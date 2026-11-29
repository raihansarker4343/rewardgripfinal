import { createClient as createSupabaseAdmin } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { createClient as createServerSupabase } from "@/lib/supabase/server";

export type FraudEventType = "signup" | "signin" | "cashout";

export interface FraudCheckInput {
  userId?: string;
  eventType: FraudEventType;
  measuredLatencyMs: number;
  downloadSpeedMbps: number;
  browserTimezone: string;
}

export interface FraudCheckResult {
  ip_address: string;
  country: string;
  isocode: string;
  city: string;
  isp: string;
  ip_timezone: string | null;
  browser_timezone: string;
  proxy_type: string;
  is_vpn_flagged: boolean;
  is_proxy_suspected: boolean;
  is_latency_spoofed: boolean;
  latency_ms: number;
  speed_mbps: number;
  risk_score: number;
  fraud_reasons: string[];
  should_hold_cashout: boolean;
  should_block_surveys: boolean;
}

interface ProxyCheckV3Entry {
  network?: {
    asn?: string;
    provider?: string;
    organisation?: string;
    type?: string;
  };
  location?: {
    country_name?: string;
    country_code?: string;
    city_name?: string;
    timezone?: string;
  };
  detections?: {
    proxy?: boolean;
    vpn?: boolean;
    compromised?: boolean;
    scraper?: boolean;
    tor?: boolean;
    hosting?: boolean;
    anonymous?: boolean;
    risk?: number;
    confidence?: number;
  };
  operator?: {
    name?: string;
    services?: string[];
  } | null;
}

const US_CA_CODES = new Set(["US", "CA"]);
const UK_WEU_CODES = new Set([
  "GB",
  "UK",
  "IE",
  "FR",
  "DE",
  "NL",
  "BE",
  "CH",
  "ES",
  "PT",
  "IT",
  "AT",
  "DK",
  "SE",
  "NO",
]);
const DISTANT_ASIA_OCEANIA_CODES = new Set([
  "BD",
  "IN",
  "PK",
  "NP",
  "LK",
  "VN",
  "TH",
  "PH",
  "ID",
  "MY",
  "SG",
  "CN",
  "JP",
  "KR",
  "AU",
  "NZ",
]);

function isLocalOrPrivateIp(ip: string): boolean {
  return (
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip.startsWith("10.") ||
    ip.startsWith("192.168.") ||
    ip.startsWith("172.16.")
  );
}

function getAdminSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey || url.includes("your-project-id")) {
    return null;
  }
  return createSupabaseAdmin(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Extracts client IP from trusted headers, queries ProxyCheck.io (cached 30m,
 * 3s timeout fail-open), evaluates Distance-vs-Latency & Timezone anomalies,
 * and persists results to Supabase via Service Role key.
 */
export async function runFraudCheck(
  input: FraudCheckInput
): Promise<FraudCheckResult> {
  const h = await headers();
  const rawForwarded = h.get("x-forwarded-for");
  const firstForwarded = rawForwarded?.split(",")[0]?.trim();
  const ip =
    h.get("cf-connecting-ip") ||
    h.get("x-real-ip") ||
    firstForwarded ||
    "127.0.0.1";
  const userAgent = h.get("user-agent") || "Unknown";

  let country = "Unknown";
  let isocode = "UNKNOWN";
  let city = "Local";
  let isp = "Local Network";
  let ipTimezone: string | null = null;
  let proxyType = "Residential";
  let proxyFlag = false;
  let proxyRisk = 0;
  let detectedFlags: string[] = [];
  let operatorName: string | null = null;

  const apiKey = process.env.PROXYCHECK_API_KEY;
  if (!isLocalOrPrivateIp(ip)) {
    try {
      const endpoint = apiKey
        ? `https://proxycheck.io/v3/${encodeURIComponent(ip)}?key=${encodeURIComponent(apiKey)}`
        : `https://proxycheck.io/v3/${encodeURIComponent(ip)}`;
      const res = await fetch(endpoint, {
        next: { revalidate: 1800 },
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) {
        const json = (await res.json()) as Record<string, ProxyCheckV3Entry>;
        const data = json[ip];
        if (data) {
          country = data.location?.country_name ?? country;
          isocode = (data.location?.country_code ?? "UNKNOWN").toUpperCase();
          city = data.location?.city_name ?? "Unknown";
          isp =
            data.network?.provider ??
            data.network?.organisation ??
            "Unknown ISP";
          ipTimezone = data.location?.timezone ?? null;
          proxyType = data.network?.type ?? "Residential";

          const det = data.detections;
          if (det) {
            const flags: string[] = [];
            if (det.proxy) flags.push("Proxy");
            if (det.vpn) flags.push("VPN");
            if (det.tor) flags.push("Tor");
            if (det.hosting) flags.push("Hosting");
            if (det.compromised) flags.push("Compromised");
            if (det.scraper) flags.push("Scraper");
            if (det.anonymous) flags.push("Anonymous");
            detectedFlags = flags;

            proxyFlag = Boolean(
              det.proxy ||
                det.vpn ||
                det.tor ||
                det.hosting ||
                det.compromised ||
                det.anonymous
            );
            proxyRisk = typeof det.risk === "number" ? det.risk : 0;
          }

          if (data.operator?.name) {
            operatorName = data.operator.name;
          }
        }
      }
    } catch {
      // Fail-open if ProxyCheck.io times out or is unreachable
    }
  }

  const reasons: string[] = [];
  let latencyScore = 0;
  let timezoneScore = 0;
  let isLatencySpoofed = false;

  if (proxyFlag) {
    const flagList = detectedFlags.length > 0 ? detectedFlags.join("/") : proxyType;
    const opSuffix = operatorName ? ` via ${operatorName}` : "";
    reasons.push(`ProxyCheck v3 flagged ${flagList}${opSuffix} (${isp})`);
  }

  // Distance vs. Latency Anomaly Detection (US-East Server Anchor)
  const rtt = Math.max(0, Math.round(input.measuredLatencyMs));
  if (rtt > 0 && !isLocalOrPrivateIp(ip)) {
    if (US_CA_CODES.has(isocode) && rtt > 180) {
      isLatencySpoofed = true;
      latencyScore += 45;
      reasons.push(
        `US/CA IP (${isocode}) exhibited ${rtt}ms RTT (>180ms overseas proxy pattern)`
      );
    } else if (UK_WEU_CODES.has(isocode) && rtt > 220) {
      isLatencySpoofed = true;
      latencyScore += 40;
      reasons.push(
        `UK/WEU IP (${isocode}) exhibited ${rtt}ms RTT (>220ms proxy routing)`
      );
    } else if (DISTANT_ASIA_OCEANIA_CODES.has(isocode) && rtt < 100) {
      isLatencySpoofed = true;
      latencyScore += 35;
      reasons.push(
        `Impossible fast RTT (${rtt}ms) for distant region (${isocode})`
      );
    }
  }

  // Timezone Mismatch Check
  if (
    ipTimezone &&
    input.browserTimezone &&
    ipTimezone.toLowerCase() !== input.browserTimezone.toLowerCase()
  ) {
    timezoneScore = 30;
    reasons.push(
      `Timezone mismatch: browser=${input.browserTimezone} vs IP=${ipTimezone}`
    );
  }

  const riskScore = Math.min(100, proxyRisk + latencyScore + timezoneScore);
  const isVpnFlagged = proxyFlag || riskScore >= 75;
  const isProxySuspected = isLatencySpoofed || timezoneScore > 0;
  const shouldHoldCashout = riskScore >= 75 || isVpnFlagged;
  const shouldBlockSurveys = riskScore >= 75 || isVpnFlagged;

  const result: FraudCheckResult = {
    ip_address: ip,
    country,
    isocode,
    city,
    isp,
    ip_timezone: ipTimezone,
    browser_timezone: input.browserTimezone,
    proxy_type: proxyType,
    is_vpn_flagged: isVpnFlagged,
    is_proxy_suspected: isProxySuspected,
    is_latency_spoofed: isLatencySpoofed,
    latency_ms: rtt,
    speed_mbps: input.downloadSpeedMbps,
    risk_score: riskScore,
    fraud_reasons: reasons,
    should_hold_cashout: shouldHoldCashout,
    should_block_surveys: shouldBlockSurveys,
  };

  // Persist securely via SUPABASE_SERVICE_ROLE_KEY (or fallback to server session client for own profile)
  const adminDb = getAdminSupabase();
  const db = adminDb ?? (await createServerSupabase());
  if (db && input.userId) {
    try {
      await Promise.all([
        adminDb
          ? adminDb.from("user_login_logs").insert({
              user_id: input.userId,
              event_type: input.eventType,
              ip_address: ip,
              country,
              city,
              location: `${city}, ${isocode}`,
              isp,
              user_agent: userAgent,
              is_vpn: isVpnFlagged,
              latency_ms: rtt,
              speed_mbps: input.downloadSpeedMbps,
              browser_timezone: input.browserTimezone,
              ip_timezone: ipTimezone,
              risk_score: riskScore,
              fraud_reasons: reasons,
              status: isVpnFlagged ? "flagged" : "success",
            })
          : Promise.resolve(),
        db
          .from("profiles")
          .update({
            last_ip: ip,
            ip_country: country,
            isp,
            is_vpn_flagged: isVpnFlagged,
            is_proxy_suspected: isProxySuspected,
            last_latency_ms: rtt,
            last_speed_mbps: input.downloadSpeedMbps,
            risk_score: riskScore,
          })
          .eq("id", input.userId),
      ]);
    } catch {
      // Fail-open if migration columns haven't been applied yet
    }
  }

  return result;
}

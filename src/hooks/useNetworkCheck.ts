"use client";

import { useCallback, useState } from "react";

export interface NetworkTelemetry {
  measuredLatencyMs: number;
  minLatencyMs: number;
  downloadSpeedMbps: number;
  browserTimezone: string;
  connectionDownlinkMbps: number | null;
  connectionRttMs: number | null;
}

interface NetworkInformationLike {
  downlink?: number;
  rtt?: number;
}

/**
 * Measures real-time client->server RTT (4 pings, discarding #1 cold-start)
 * and 100KB download throughput, plus browser timezone for VPN/proxy detection.
 */
export async function measureNetworkTelemetry(): Promise<NetworkTelemetry> {
  const pings: number[] = [];

  for (let i = 0; i < 4; i++) {
    const start = performance.now();
    try {
      await fetch(`/api/ping?t=${Date.now()}-${i}`, {
        method: "GET",
        cache: "no-store",
      });
      const elapsed = Math.round(performance.now() - start);
      pings.push(elapsed);
    } catch {
      pings.push(0);
    }
  }

  // Discard the 1st ping (DNS/TLS handshake overhead)
  const validPings = pings.slice(1).filter((p) => p > 0);
  const sorted = [...validPings].sort((a, b) => a - b);
  const minLatencyMs = sorted[0] ?? 0;
  const medianLatencyMs =
    sorted.length > 0 ? sorted[Math.floor(sorted.length / 2)] : 0;

  let downloadSpeedMbps = 0;
  try {
    const dlStart = performance.now();
    const res = await fetch(`/api/speedtest?t=${Date.now()}`, {
      method: "GET",
      cache: "no-store",
    });
    const buf = await res.arrayBuffer();
    const elapsedSec = Math.max(0.001, (performance.now() - dlStart) / 1000);
    downloadSpeedMbps = Number(
      ((buf.byteLength * 8) / (elapsedSec * 1_000_000)).toFixed(2)
    );
  } catch {
    downloadSpeedMbps = 0;
  }

  const navWithConn = navigator as Navigator & {
    connection?: NetworkInformationLike;
  };
  const browserTimezone =
    Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

  return {
    measuredLatencyMs: medianLatencyMs,
    minLatencyMs,
    downloadSpeedMbps,
    browserTimezone,
    connectionDownlinkMbps: navWithConn.connection?.downlink ?? null,
    connectionRttMs: navWithConn.connection?.rtt ?? null,
  };
}

export function useNetworkCheck() {
  const [checking, setChecking] = useState(false);
  const [lastTelemetry, setLastTelemetry] = useState<NetworkTelemetry | null>(
    null
  );

  const runCheck = useCallback(async () => {
    setChecking(true);
    try {
      const result = await measureNetworkTelemetry();
      setLastTelemetry(result);
      return result;
    } finally {
      setChecking(false);
    }
  }, []);

  return { runCheck, checking, lastTelemetry };
}

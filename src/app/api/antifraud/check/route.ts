import { NextResponse } from "next/server";
import { runFraudCheck, type FraudEventType } from "@/lib/fraudCheck";

interface FraudCheckRequestBody {
  userId?: string;
  eventType?: FraudEventType;
  measuredLatencyMs?: number;
  downloadSpeedMbps?: number;
  browserTimezone?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as FraudCheckRequestBody;
    const result = await runFraudCheck({
      userId: body.userId,
      eventType: body.eventType ?? "signin",
      measuredLatencyMs: Number(body.measuredLatencyMs ?? 0),
      downloadSpeedMbps: Number(body.downloadSpeedMbps ?? 0),
      browserTimezone: body.browserTimezone || "UTC",
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      {
        risk_score: 0,
        is_vpn_flagged: false,
        is_proxy_suspected: false,
        is_latency_spoofed: false,
        fraud_reasons: [],
        should_hold_cashout: false,
        should_block_surveys: false,
      },
      { status: 200 }
    );
  }
}

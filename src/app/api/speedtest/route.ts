import { NextResponse } from "next/server";

// Pre-allocated 100KB static payload for consistent throughput measurement
const PAYLOAD_BYTES = 102400;
const STATIC_BUFFER = new Uint8Array(PAYLOAD_BYTES).fill(0x5a);

export async function GET() {
  return new NextResponse(STATIC_BUFFER, {
    status: 200,
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Length": String(PAYLOAD_BYTES),
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    },
  });
}

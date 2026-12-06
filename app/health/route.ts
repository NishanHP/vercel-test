import { NextResponse } from "next/server";
import { buildHealthPayload } from "@/lib/status";

export const dynamic = "force-dynamic";

export async function GET() {
  const payload = buildHealthPayload(process.env.NODE_ENV);
  return NextResponse.json(payload, { status: 200 });
}
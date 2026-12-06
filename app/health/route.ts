import { NextResponse, connection } from "next/server";
import { buildHealthPayload } from "@/lib/status";

export async function GET() {
  await connection();
  const payload = buildHealthPayload(process.env.NODE_ENV);
  return NextResponse.json(payload, { status: 200 });
}
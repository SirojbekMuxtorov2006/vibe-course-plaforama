import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email } = await request.json();
  return NextResponse.json({ ok: true, message: `${email} subscribed to VibeCode Dispatch.` });
}

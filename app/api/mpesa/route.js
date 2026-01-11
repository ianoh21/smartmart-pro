import { NextResponse } from "next/server";
import { stkPush } from "@/lib/mpesa";

export async function POST(req) {
  const { phone, amount } = await req.json();
  await stkPush({ phone, amount, accountRef: "SMARTMART" });
  return NextResponse.json({ success: true });
}

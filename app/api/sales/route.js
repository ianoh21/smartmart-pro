import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Sale from "@/models/Sale";

export async function POST(req) {
  await connectDB();
  const sale = await req.json();
  const saved = await Sale.create(sale);
  return NextResponse.json(saved);
}

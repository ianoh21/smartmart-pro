import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import AuditLog from "@/models/AuditLog";

export async function POST(req) {
  await connectDB();
  const { itemName, adminEmail } = await req.json();

  await AuditLog.create({
    action: "REMOVE_SCANNED_ITEM",
    performedBy: adminEmail,
    role: "admin",
    metadata: { itemName },
  });

  return NextResponse.json({ success: true });
}

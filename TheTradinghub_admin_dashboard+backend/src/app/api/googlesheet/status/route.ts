/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextRequest, NextResponse } from "next/server";
import { fetchSheet } from "@/lib/googleSheet";

export async function GET(req: NextRequest) {
  try {
    const data = await fetchSheet("status");
    return NextResponse.json({ data, message: "Status Sheet Data fetched" });
  } catch (err: any) {
    console.error("Error fetching status sheet:", err);
    return NextResponse.json({ error: "Failed to fetch status sheet" }, { status: 500 });
  }
}

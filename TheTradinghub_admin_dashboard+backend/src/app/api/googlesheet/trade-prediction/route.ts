/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextRequest, NextResponse } from "next/server";
import { fetchSheet } from "@/lib/googleSheet";

export async function GET(req: NextRequest) {
  try {
    const data = await fetchSheet("ML");
    return NextResponse.json({ data, message: "Trade Prediction Sheet Data fetched" });
  } catch (err: any) {
    console.error("Error fetching trade prediction sheet:", err);
    return NextResponse.json({ error: "Failed to fetch trade prediction sheet" }, { status: 500 });
  }
}

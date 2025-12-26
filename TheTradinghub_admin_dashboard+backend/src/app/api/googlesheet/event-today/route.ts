
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */import { NextRequest, NextResponse } from "next/server";
import { fetchSheet } from "@/lib/googleSheet";

export async function GET(req: NextRequest) {
  try {
    const data = await fetchSheet("Eco");
    return NextResponse.json({ data, message: "Event Today Sheet Data fetched" });
  } catch (err: any) {
    console.error("Error fetching event today sheet:", err);
    return NextResponse.json({ error: "Failed to fetch event today sheet" }, { status: 500 });
  }
}

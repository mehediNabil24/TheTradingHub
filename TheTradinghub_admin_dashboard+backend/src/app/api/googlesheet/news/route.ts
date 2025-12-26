
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */import { NextRequest, NextResponse } from "next/server";
import { fetchSheet } from "@/lib/googleSheet";

export async function GET(req: NextRequest) {
  try {
    const data = await fetchSheet("News");
    return NextResponse.json({ data, message: "News Sheet Data fetched" });
  } catch (err: any) {
    console.error("Error fetching news sheet:", err);
    return NextResponse.json({ error: "Failed to fetch news sheet" }, { status: 500 });
  }
}

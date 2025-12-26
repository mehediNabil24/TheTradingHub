/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-function */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// ---- Helper: Unified Response ---- //
function jsonResponse(success: boolean, message: string, data: any = null, status = 200) {
  return NextResponse.json(
    { success, message, data },
    { status }
  );
}

// ---- Helper: Validate Email + Password ---- //
function validateCredentials(body: any) {
  if (!body?.email || !body?.password) {
    return "Email and password are required";
  }
  return null;
}

// --------------------
//        POST
// --------------------
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validation
    const error = validateCredentials(body);
    if (error) return jsonResponse(false, error, null, 400);

    // Create entry
    const created = await prisma.emailAuth.create({
      data: {
        email: body.email,
        password: body.password,
      },
    });

    return jsonResponse(true, "Email & password created successfully", created, 201);

  } catch (err: any) {
    return jsonResponse(false, err.message || "Internal server error", null, 500);
  }
}

// --------------------
//        PATCH
// --------------------

export async function GET(req: NextRequest) {
  try {
    const emailAuthList = await prisma.emailAuth.findMany({
      orderBy: { createdAt: "desc" } 
    });

    return NextResponse.json(
      {
        success: true,
        message: "Email auth list fetched successfully",
        data: emailAuthList,
      },
      { status: 200 }
    );

  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message || "Failed to fetch email auth list",
      },
      { status: 500 }
    );
  }
}


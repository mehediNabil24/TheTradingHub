/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Helper to send JSON responses consistently
function jsonResponse(
  success: boolean,
  message: string,
  data: Record<string, unknown> = {},
  status = 200
) {
  return NextResponse.json({ success, message, data }, { status });
}

// Validate email + password
function validateCredentials(body: { email?: string; password?: string }) {
  if (!body?.email || !body?.password) {
    return "Email and password are required";
  }
  return null;
}

export async function PATCH(
  req: NextRequest,
  context: any
) {
  try {
    const { params } = context;
    const body: Record<string, unknown> = await req.json();

    console.log("Request Body:", body);
    console.log("Param ID:", params.id);

    // Extract expected fields
    const email = body.email as string | undefined;
    const password = body.password as string | undefined;

    // 1. Validate input
    const error = validateCredentials({ email, password });
    if (error) return jsonResponse(false, error, {}, 400);

    // 2. Update the record by ID
    const updated = await prisma.emailAuth.update({
      where: { id: params.id },
      data: {
        email,
        password,
      },
    });

    // 3. Return success response
    return jsonResponse(
      true,
      "Email & password updated successfully",
      updated,
      200
    );

  } catch (err: unknown) {
    console.error("Update Error:", err);

    const message =
      err instanceof Error ? err.message : "Internal server error";

    return jsonResponse(false, message, {}, 500);
  }
}

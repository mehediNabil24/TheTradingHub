/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
// app/api/admin/route.ts

import { NextRequest } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";

export async function GET(req: NextRequest) {
  try {
    const headers = req.headers;
    const role = headers.get("x-user-role");

    if (role !== "SUPERADMIN") {
      return response.unauthorized({
        error: "Unauthorized",
        message: "Super Admin Authorization required",
      });
    }

    const data = await prisma.user.findMany({
      omit: { password: true },
    });

    return response.success({
      data: data,
    });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError({
      error: "Failed to fetch Admins",
      message: "Unable to retrieve Admins",
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const headers = req.headers;
    const role = headers.get("x-user-role");

    // if (role !== "SUPERADMIN") {
    //   return response.unauthorized({
    //     error: "Unauthorized",
    //     message: "Super Admin Authorization required",
    //   });
    // }

    const body = await req.json();
    const { email, password: inputPassword } = body;

    // Validate required fields
    if (!email || !inputPassword) {
      return response.badRequest({
        error: "Missing required fields",
        message: "email and password are required",
      });
    }

    const hashedPassword = await hash(inputPassword, 12);
    const admin = await prisma.user.create({
      data: {
        email: email,
        password: hashedPassword,
        role: "ADMIN",
      },
    });

    const { password, ...userData } = admin;

    return response.created({
      data: userData,
      message: "Admin created successfully",
    });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError({
      error: "Failed to create Admin",
      message: "Unable to create Admin",
    });
  }
}

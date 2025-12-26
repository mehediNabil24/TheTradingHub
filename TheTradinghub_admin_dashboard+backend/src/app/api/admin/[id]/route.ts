/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";
import bcrypt from "bcryptjs";


export async function POST(req:NextRequest) {
  
  const { email, password } = await req.json();

    const hashedPassword = await bcrypt.hash(password, 10);
      const createCustomer = await prisma?.user.create({
          data: {
              email: email,
              password: hashedPassword,
              role:"SUPERADMIN"
          }
      });

  return NextResponse.json({
    message: "Admin added successfully",
    status: 200,
    user: createCustomer
  });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const headers = req.headers;
    const role = headers.get("x-user-role");

    if (role !== "SUPERADMIN") {
      return response.unauthorized({
        error: "Unauthorized",
        message: "Super Admin Authorization required",
      });
    }

    const id = (await params).id;

    const exists = await prisma.user.findFirst({ where: { id } });
    if (!exists) {
      return response.notFound({
        message: "Admin not Found",
      });
    }

    await prisma.user.delete({ where: { id } });

    return response.success({
      message: "Admin deleted successfully",
    });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError({
      error: "Failed to delete Admin",
      message: "Unable to delete Admin",
    });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const headers = req.headers;
    const role = headers.get("x-user-role");

    if (role !== "SUPERADMIN") {
      return response.unauthorized({
        error: "Unauthorized",
        message: "Super Admin Authorization required",
      });
    }

    const id = (await params).id;
    const body = await req.json();

    // Validate required fields
    if (!body.status) {
      return response.badRequest({
        error: "Missing required field",
        message: "status field required",
      });
    }

    if (!["active", "inactive"].includes(body.status.toLowerCase())) {
      return response.badRequest({
        error: "Invalid status field",
        message: "status must be `active` or `inactive`",
      });
    }

    const exists = await prisma.user.findFirst({ where: { id } });
    if (!exists) {
      return response.notFound({
        message: "Admin not Found",
      });
    }

    if (exists.status.toLowerCase() === body.status.toLowerCase()) {
      return response.badRequest({
        error: "Invalid status field",
        message: `Admin status is already ${exists.status}`,
      });
    }

    // Update status
    await prisma.user.update({
      where: { id },
      data: {
        status: body.status.toLowerCase() === "active" ? "ACTIVE" : "INACTIVE",
      },
    });

    return response.success({
      message: "Admin Status Updated",
    });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError({
      error: "Failed to update Admin status",
      message: "Unable to update Admin status",
    });
  }
}

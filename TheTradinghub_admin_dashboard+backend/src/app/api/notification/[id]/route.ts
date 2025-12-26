
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";
import { emit } from "process";

/**
 * -------------------------------------------
 * GET /api/notification/[id]
 * -------------------------------------------
 */

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {

    const email = (await params).id;

    if (!email) return response.badRequest({ message: "Missing Email for geting Notificaiton" });

    const notification = await prisma.notification.findMany({ where: { 
      senderEmail: email
     } });

    if (!notification) return response.notFound({ message: "DropDown not found" });

    return response.success({
      message: "Notification Get  fetched successfully",
      data: notification,
    });
  } catch (error: any) {
    console.error("GET /DropDown error:", error);
    return response.internalError({ message: error.message });
  }
}

/**
 * -------------------------------------------
 * PUT /api/notification/[id]
 * -------------------------------------------
 */
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = (await params).id;
    if (!id) return response.badRequest({ message: "Missing product ID" });

    const body = await req.json();

    const updatedCustomer = await prisma.notification.update({
      where: { id },
      data: {
        ...body
      },
    });
   
    return response.success({
      message: "Customer updated successfully",
      data: updatedCustomer,
    });
  } catch (error: any) {
    console.error("PUT /product error:", error);
    return NextResponse.json(
      { message: error.message || "Failed to update product" },
      { status: 500 }
    );
  }
}

/**
 * -------------------------------------------
 * DELETE /api/notification/[id]
 * -------------------------------------------
 */
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    
    const id = (await params).id;
    if (!id) return response.badRequest({ message: "Missing product ID" });

    const deletedItem = await prisma.notification.delete({
      where: { id },
    });

    return response.success({
      message: "Customer deleted successfully",
      data: deletedItem,
    });

  } catch (error: any) {
    console.error("DELETE /product error:", error);
    return response.internalError({ message: error.message });
  }
}

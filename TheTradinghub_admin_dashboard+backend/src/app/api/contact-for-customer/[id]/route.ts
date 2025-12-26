/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";

/**
 * -------------------------------------------
 * GET /api/contactForCustomer/[id]
 * -------------------------------------------
 */

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {

    const id = (await params).id;
    if (!id) return response.badRequest({ message: "Missing DropDown ID" });

    const dropDown = await prisma.contactForCustomer.findUnique({ where: { id } });
    if (!dropDown) return response.notFound({ message: "ContactUs  not found" });

    return response.success({
      message: "ContactUs fetched successfully",
      data: dropDown,
    });
  } catch (error: any) {
    console.error("GET /DropDown error:", error);
    return response.internalError({ message: error.message });
  }
}

/**
 * -------------------------------------------
 * PUT /api/contactForCustomer/[id]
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

    const updatedCustomer = await prisma.contactForCustomer.update({
      where: { id },
      data: {
        ...body
      },
    });
   
    return response.success({
      message: "ContactUs updated successfully",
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
 * DELETE /api/contactForCustomer/[id]
 * -------------------------------------------
 */
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    
    const id = (await params).id;
    if (!id) return response.badRequest({ message: "Missing product ID" });

    const deletedItem = await prisma.contactForCustomer.delete({
      where: { id },
    });

    return response.success({
      message: "contactUs Delete deleted successfully",
      data: deletedItem,
    });

  } catch (error: any) {
    console.error("DELETE /product error:", error);
    return response.internalError({ message: error.message });
  }
}


/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";

/**
 * -------------------------------------------
 * GET /api/home-text/[id]
 * -------------------------------------------
 */

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {

    const id = (await params).id;
    if (!id) return response.badRequest({ message: "Missing product ID" });

    const product = await prisma.choseList.findUnique({ where: { id } });
    if (!product) return response.notFound({ message: "Product not found" });

    return response.success({
      message: "Product Get  fetched successfully",
      data: product
    });

  } catch (error: any) {
    console.error("GET /DropDown error:", error);
    return response.internalError({ message: error.message });
  }
}

/**
 * -------------------------------------------
 * PUT /api/home-text/[id]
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

    if(!body && !id) return response.badRequest({ message: "Missing product ID" });

    const updatedCustomer = await prisma.choseList.update({
      where: { id },
      data: {
        ...body
      },
    });

    if(!updatedCustomer) return response.notFound({ message: "Text not found" });

    return response.success({
      message: "Text updated successfully",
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
 * DELETE /api/home-text/[id]
 * -------------------------------------------
 */
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    
    const id = (await params).id;
    if (!id) return response.badRequest({ message: "Missing product ID" });

    const deletedItem = await prisma.choseList.delete({
      where: { id },
    });

    if(!deletedItem) return response.notFound({ message: "Text not found" });
   
    return response.success({
      message: "Text deleted successfully",
      data: true,
    });

  } catch (error: any) {
    console.error("DELETE /product error:", error);
    return response.internalError({ message: error.message });
  }
}

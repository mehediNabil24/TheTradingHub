/* eslint-disable @typescript-eslint/no-explicit-any */

/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";
import bcrypt from "bcryptjs";
import { AArrowDown } from "lucide-react";

/**
 * -------------------------------------------
 * GET /api/connectAccount/[id]
 * -------------------------------------------
 */

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {

    const id = (await params).id;
    if (!id) return response.badRequest({ message: "Missing DropDown ID" });

    const dropDown = await prisma.drowpDown.findUnique({ where: { id } });
    if (!dropDown) return response.notFound({ message: "DropDown not found" });

    return response.success({
      message: "DropDown fetched successfully",
      data: dropDown,
    });
  } catch (error: any) {
    console.error("GET /DropDown error:", error);
    return response.internalError({ message: error.message });
  }
}

/**
 * -------------------------------------------
 * PUT /api/connectAccount/[id]
 * -------------------------------------------
 */
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string;}> }
) {
  try {
    const id = (await params).id;
    if (!id) return response.badRequest({ message: "Missing product ID" });
    const body = await req.json();



    const updatedCustomer = await prisma.drowpDown.update({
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
 * DELETE /api/connectAccount/[id]
 * -------------------------------------------
 */

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string; }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return response.badRequest({ message: "Missing ID parameter" });
    }

    const result = await prisma.$transaction(async (tx : any) => {
      const deletedItem = await tx.drowpDown.delete({
        where: { id },
      });

      const itemsToUpdate = await tx.drowpDown.findMany({
        where: {
          fildType: deletedItem.fildType,
          orderIndex: { gt: deletedItem.orderIndex },
        },
        orderBy: { orderIndex: "asc" },
      });

      const updatePromises = itemsToUpdate.map((item : any) =>
        tx.drowpDown.update({
          where: { id: item.id },
          data: { orderIndex: item.orderIndex - 1 },
        })
      );

      await Promise.all(updatePromises);

      return {
        deletedItem,
        updatedCount: updatePromises.length,
      };
    });


    return response.success({
      message: "Item deleted and orderIndex updated successfully",
      data: result,
    });
  } catch (error: any) {
    console.error("DELETE /connectAccount error:", error);
    return response.internalError({ message: error.message });
  }
}

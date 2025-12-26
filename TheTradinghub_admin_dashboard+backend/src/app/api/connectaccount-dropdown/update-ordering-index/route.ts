/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { jwtVerify } from "jose";
import { config } from "../../../../lib/config";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const secret = new TextEncoder().encode(config.auth.jwtSecret);

export async function PUT(req: NextRequest) {
  try {
    const token = req.headers.get("authorization");
    if (!token)
      return NextResponse.json({ message: "Missing token" }, { status: 401 });

    const { payload } = await jwtVerify(token, secret);
    if (!payload)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { itemId, newOrderIndex , fildType} = body;

    if (!itemId || typeof newOrderIndex !== "number") {
      return NextResponse.json(
        { message: "Missing or invalid parameters" },
        { status: 400 }
      );
    }

    const currentItem = await prisma.drowpDown.findUnique({
      where: { id: itemId },
    });

    if (!currentItem)
      return NextResponse.json({ message: "Item not found" }, { status: 404 });

    const currentIndex = currentItem.orderIndex;
    const targetIndex = newOrderIndex;

    if (currentIndex === targetIndex) {
      return NextResponse.json({ message: "No change in order index" });
    }

    const result = await prisma.$transaction(async (tx: any) => {
      if (targetIndex > currentIndex) {

    await tx.drowpDown.updateMany({
        where: { 
                fildType : fildType,
                orderIndex: { gt: currentIndex, lte: targetIndex }
         },
          data: { orderIndex: { decrement: 1 } },
        });

      } else {
        
       await tx.drowpDown.updateMany({
          where: { 
            fildType : fildType,
            orderIndex: { gte: targetIndex, lt: currentIndex }
        },
          data: { orderIndex: { increment: 1 } },
        });

    }

      const updatedItem = await tx.drowpDown.update({
        where: { id: itemId },
        data: { orderIndex: targetIndex },
      });

      return updatedItem;
    });

    return NextResponse.json({
      message: "Order index updated successfully",
      data: result,
    });

  } catch (error: unknown) {
    console.error("PUT /connectAccount error:", error);

    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Internal Server Error" },
      { status: 500 }
    );
  }
}
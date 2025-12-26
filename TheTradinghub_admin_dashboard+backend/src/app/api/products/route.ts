/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/products/route.ts

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";


export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    return response.success({ data: products });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError();
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      date,
      name,
      monthlyAvg,
      dailyAvg,
      equityStopLoss,
      avgTradeLength,
      description,
    } = body;

    const lastProduct = await prisma.product.findFirst({
      orderBy: { orderingIndex: "desc" },
    });
    const nextIndex = lastProduct ? lastProduct.orderingIndex + 1 : 1;

    console.log(date,'checkiing data issue ========>')

    const product = await prisma.product.create({
      data: {
        date: date,
        name,
        monthlyAvg: monthlyAvg ? parseFloat(monthlyAvg) : null,
        dailyAvg: dailyAvg ? parseFloat(dailyAvg) : null,
        equityStopLoss: equityStopLoss ? parseFloat(equityStopLoss) : null,
        avgTradeLength,
        description,
        orderingIndex: nextIndex,
      },
    });

    return response.created({ data: product });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError();
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();

    const updatedProducts = await prisma.$transaction(
      body.map((item: { id: string; orderingIndex: number }) =>
        prisma.product.update({
          where: { id: item.id },
          data: { orderingIndex: item.orderingIndex },
        })
      )
    );

    return NextResponse.json({
      message: "Products updated successfully",
      data: updatedProducts ? updatedProducts : [],
      status: updatedProducts ? 200 : 500,
    });
  } catch (error: any) {
    console.log(error.message);
    return NextResponse.json(
      { error: "Failed to update Products" },
      { status: 500 }
    );
  }
}

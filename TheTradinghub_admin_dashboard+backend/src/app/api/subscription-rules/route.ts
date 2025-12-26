/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/subscription-rules/route.ts

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

import * as response from "@/lib/response";

export async function GET() {
  try {
    const rules = await prisma.subscriptionRule.findMany({
      orderBy: { createdAt: "desc" },
    });
    return response.success({ data: rules });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError();
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { rule } = body;

    const lastRule = await prisma.subscriptionRule.findFirst({
      orderBy: { orderingIndex: "desc" },
    });
    const nextIndex = lastRule ? lastRule.orderingIndex + 1 : 1;

    const subscriptionRule = await prisma.subscriptionRule.create({
      data: {
        rule,
        orderingIndex: nextIndex,
      },
    });

    return response.created({ data: subscriptionRule });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError();
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();

    const updatedRules = await prisma.$transaction(
      body.map((item: { id: string; orderingIndex: number }) =>
        prisma.subscriptionRule.update({
          where: { id: item.id },
          data: { orderingIndex: item.orderingIndex },
        })
      )
    );

    return NextResponse.json({
      message: "Rules updated successfully",
      data: updatedRules ? updatedRules : [],
      status: updatedRules ? 200 : 500,
    });
  } catch (error: any) {
    console.log(error.message);
    return NextResponse.json(
      { error: "Failed to update Rules" },
      { status: 500 }
    );
  }
}

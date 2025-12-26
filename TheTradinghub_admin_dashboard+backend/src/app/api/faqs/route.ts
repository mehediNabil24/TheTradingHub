/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/faqs/route.ts

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";

export async function GET() {
  try {
    const faqs = await prisma.fAQ.findMany({
      orderBy: { createdAt: "desc" },
    });
    return response.success({ data: faqs });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError({
      error: "Failed to fetch FAQs",
      message: "Unable to retrieve FAQs",
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { question, answer } = body;

    // Validate required fields
    if (!question || !answer) {
      return response.badRequest({
        error: "Missing required fields",
        message: "Question and answer are required",
      });
    }

    const lastFAQ = await prisma.fAQ.findFirst({
      orderBy: { orderingIndex: "desc" },
    });
    const nextIndex = lastFAQ ? lastFAQ.orderingIndex + 1 : 1;

    const faq = await prisma.fAQ.create({
      data: {
        question,
        answer,
        orderingIndex: nextIndex,
      },
    });

    return response.created({
      data: faq,
      message: "FAQ created successfully",
    });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError({
      error: "Failed to create FAQ",
      message: "Unable to create FAQ",
    });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    console.log(body, "body");

    const updatedFaqs = await prisma.$transaction(
      body.map((item: { id: string; orderingIndex: number }) =>
        prisma.fAQ.update({
          where: { id: item.id },
          data: { orderingIndex: item.orderingIndex },
        })
      )
    );

    // console.log(updatedFaqs,'updatedFaqs');

    return NextResponse.json({
      message: "FAQs updated successfully",
      data: updatedFaqs ? updatedFaqs : [],
      status: updatedFaqs ? 200 : 500,
    });
  } catch (error: any) {
    console.log(error.message);
    return NextResponse.json(
      { error: "Failed to update FAQ" },
      { status: 500 }
    );
  }
}

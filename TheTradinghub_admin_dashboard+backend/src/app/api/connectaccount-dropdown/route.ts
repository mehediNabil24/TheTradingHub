/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { jwtVerify } from "jose";
import { config } from "../../../lib/config";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
const secret = new TextEncoder().encode(config.auth.jwtSecret);

// add dropdown list 
export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get("authorization");
    if (!token) {
      return NextResponse.json({ error: "Missing token" }, { status: 401 });
    }

    const { payload } = await jwtVerify(token , secret);
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const bodyData = await req.json();
    const { fildType, fieldValue } = bodyData;

    if (!fildType || !fieldValue) {
      return NextResponse.json(
        { error: "Missing required fields: fildType or fieldValue" },
        { status: 400 }
      );
    }

    const lastItem = await prisma.drowpDown.findFirst({
      where: { fildType },
      orderBy: { orderIndex: "desc" },
      select: { orderIndex: true },
    });

    console.log(lastItem, "lastItem data ===========>");

    const nextOrderIndex = (lastItem?.orderIndex ?? 0) + 1;

    const createConnectData = await prisma.drowpDown.create({
      data: {
        fildType,
        fieldValue,
        orderIndex: nextOrderIndex,
      },
    });

    return NextResponse.json(
      {
        message: "Dropdown item created successfully",
        data: createConnectData,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("POST /drowpDown error:", error);

    if(error instanceof Error){
      return NextResponse.json(
        { error: error.message || "Internal server error" },
        { status: 500 }
      );
    }
  }

    return NextResponse.json(
      { error:  "Internal server error" },
      { status: 500 }
    );
}

// Get dropdown list
export async function GET() {
    try{
      
    const user = await prisma?.drowpDown.findMany({});

    return NextResponse.json({
      message: "Dropdown data fetched",
      status: 200,
      user: user
    });

    }catch(error: unknown){
      console.log(error,'checkign error ');
        return NextResponse.json(
          { error: "Internal server error"  },
          { status: 500 }
        );
    }
}

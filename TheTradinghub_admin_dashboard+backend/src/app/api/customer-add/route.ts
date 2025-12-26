/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
// app/api/auth/route.ts
import { jwtVerify } from "jose";
import { config } from "../../../lib/config";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

const secret = new TextEncoder().encode(config.auth.jwtSecret);

// customer add 
export async function POST(req: NextRequest) {
  try {
    const { email, password , refUserUniquId , name  } = await req.json();

    const token = req.headers.get('authorization')
    console.log(token, "token");

    const { payload } = await jwtVerify(token as any, secret);


    if(!payload){
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    };

    // Write function for reodering index
    const findAllUsers = await  prisma?.accountHolderManagement.findMany({});
    const userCountCreateIndex = findAllUsers.length + 1;

    const hashedPassword = await bcrypt.hash(password, 10);
    const createCustomer = await prisma?.accountHolderManagement.create({
        data: {
            email: email,
            password: hashedPassword,
            refUserUniquId: refUserUniquId,
            name: name,
            orderingIndex: userCountCreateIndex
          }
    });

    if(!createCustomer){
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    };

    const user = await prisma?.accountHolderManagement.findUnique({
      where: { id: createCustomer?.id },
    });

    return NextResponse.json({
      message: "Customer added successfully",
      status: 200,
      user: user
    });

  } catch (error: any) {
    console.log(error.message);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// get Customer 
export async function GET(req:NextRequest) {
    try{

    const token = req.headers.get('authorization');
    const { payload } = await jwtVerify(token as any, secret);

    if(!payload){
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    };

    const user = await prisma?.accountHolderManagement.findMany({});

    return NextResponse.json({
      message: "Customer added successfully",
      status: 200,
      user: user
    });

    }catch(error: any){
        console.log(error.message);
        return NextResponse.json(
          { error: "Internal server error" },
          { status: 500 }
        );
    }
}


export async function PUT(req: NextRequest) {
  try {
    const { moveIndexNumber, itemId } = await req.json();
    const token = req.headers.get("authorization");
    const { payload } = await jwtVerify(token as any, secret);

    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const currentItem = await prisma.accountHolderManagement.findUnique({
      where: { id: itemId },
      select: { orderingIndex: true },
    });

    if (!currentItem) {
      return NextResponse.json(
        { error: "Item not found" },
        { status: 404 }
      );
    }

    const currentIndex = currentItem.orderingIndex;
    const targetIndex = moveIndexNumber;

    // If indices are the same, no action needed
    if (currentIndex === targetIndex) {
      return NextResponse.json(
        { message: "No change needed" },
        { status: 200 }
      );
    }

    // Perform reordering transaction
    const updatedItem = await prisma.$transaction(async (tx) => {
      if (targetIndex > currentIndex) {
        await tx.accountHolderManagement.updateMany({
          where: {
            orderingIndex: { gt: currentIndex, lte: targetIndex },
          },
          data: { orderingIndex: { decrement: 1 } },
        });
      } else {
        await tx.accountHolderManagement.updateMany({
          where: {
            orderingIndex: { gte: targetIndex, lt: currentIndex },
          },
          data: { orderingIndex: { increment: 1 } },
        });
      }

      return tx.accountHolderManagement.update({
        where: { id: itemId },
        data: { orderingIndex: targetIndex },
      });
    });

    return NextResponse.json({
      message: "Reordering successful",
      status: 200,
      updatedItem,
    });
  } catch (error: any) {
    console.log("Reorder error:", error.message);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}


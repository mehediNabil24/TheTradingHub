// app/api/auth/route.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { jwtVerify } from "jose";
import { config } from "../../../lib/config";
import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@/lib/prisma"
const secret = new TextEncoder().encode(config.auth.jwtSecret);

// customer add 
export async function POST(req: NextRequest) {
  try {
    const bodyData = await req.json();

    const token = req.headers.get('authorization');
    const { payload } = await jwtVerify(token as any, secret);

    if(!payload){
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    };

    const ceateNotification = await prisma?.notification.create({
        data: {
            ...bodyData
        }
    });

    if(!ceateNotification){
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    };

    return NextResponse.json({
      message: "Customer added successfully",
      status: 200,
      user: ceateNotification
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

    const notification = await prisma?.notification.findMany({});

    return NextResponse.json({
      message: "Customer added successfully",
      status: 200,
      user: notification
    });

    }catch(error: any){
        console.log(error.message);
        return NextResponse.json(
          { error: "Internal server error" },
          { status: 500 }
        );
    }
}


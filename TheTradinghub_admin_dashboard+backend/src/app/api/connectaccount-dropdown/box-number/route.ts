import { jwtVerify } from "jose";
import { config } from "../../../../lib/config";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const secret = new TextEncoder().encode(config.auth.jwtSecret);

export async function POST(req:NextRequest) {
  const bodyData = await req.json();

  const token = req.headers.get('authorization');
  if(!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { payload } = await jwtVerify(token , secret);

  if(!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { userId, numberOfBox } = bodyData;

  console.log(numberOfBox,'checking number box here = >');

  const isUserExite = await prisma.accountHolderManagement.findUnique({
    where:{
      id: userId
    }
  });

  if(!isUserExite) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const updateUserBoxCount = await prisma.accountHolderManagement.update({
    where:{
      id: userId
    }, 
    data:{
      numberOfBox: numberOfBox 
    }
  });

  if(!updateUserBoxCount) return NextResponse.json({ error: "Not Creating Update the boxNumber" }, { status: 500 });

  return NextResponse.json({
    message: "Box Number added successfully",
    status: 200,
    user: updateUserBoxCount
  });
}

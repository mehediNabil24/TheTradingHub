/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { jwtVerify } from "jose";
import { config } from "../../../../lib/config";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/sendEmail";
import { generateImprovedAdminEmail } from "@/utils/emailTamplate/generateTemplateForConnectAccount";
import { accountConnectionEmail } from "@/utils/emailTamplate/account-connect-response";


const secret = new TextEncoder().encode(config.auth.jwtSecret);

export async function POST(req: NextRequest) {
  try {

  const bodyData = await req.json();

  const token = req.headers.get('authorization');
  if(!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { payload } = await jwtVerify(token as any, secret);

  if(!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const findUser = await prisma.accountHolderManagement.findUnique({
        where:{
            id: payload.userId as any
        }
  });

  
  const generateReference = (type: 'ACCOUNT' | 'SUPPORT') => {
      return `${type}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
  };

  const genertaeAccountReference = generateReference("ACCOUNT");

  console.log(bodyData, "findUser data ===========>");

  const bodyDataWithEmail = bodyData.map((item: any) => ({
    ...item,
     userEmail: findUser?.email
  }));

  const newDataMarge = bodyDataWithEmail.map((item: any) => ({
    ...item,
    reffernceNumber: genertaeAccountReference
  }));

  // sending email to the admin b
  await sendMail({
      to: process.env.ACCOUNT_CONNECTION || "accountconnections@fintechstrategies.ai",
      // to: "mehedinabil13@gmail.com",
      subject: "Connect Account Request",
      html: generateImprovedAdminEmail(newDataMarge)
  });
  
    // sending email to customer
  await sendMail({
      to: findUser?.email || "",
      subject: "Account Connection Request",
      html: accountConnectionEmail({
        firstName: findUser?.name,
        referenceNumber: genertaeAccountReference as string
      })
  })
    
  const createConnectPost = await prisma.accountConnectionList.createMany({data:[
        ...bodyDataWithEmail
  ]});

  if(!createConnectPost){
      return NextResponse.json(
        { error: "Somting went wrong" },
        { status: 500 }
      );
  };

  return NextResponse.json({
      message: "Customer added successfully",
      status: 200,
      user: createConnectPost
    });

  } catch (error: any) {
    console.log(error.message);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
    try{

    const user = await prisma.accountConnectionList.findMany({});

    return NextResponse.json({
      message: "Customer Get  successfully",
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

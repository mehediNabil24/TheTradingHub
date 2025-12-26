/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import { NextRequest } from "next/server";
import * as response from "@/lib/response";
import { prisma } from "@/lib/prisma";
/**
 * ----------------------------- 
 * POST /api/emailsend/email-template-edite
 * -----------------------------
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if(!body?.content) return response.badRequest({ message: "Missing required fields" });
    const result = await prisma.mainContactFromTemplate.create({
        data:{
            ...body
        }
    });

    if(!result) return response.badRequest({ message: "Failed to create home text edite" });

    return response.created({ data: result });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError();
  }
}


/**
 * -----------------------------
 * GET /api/emailsend/email-template-edite
 * ---------------------------- 
 */
export async function GET() {
  try {
    
    const homeText = await prisma.mainContactFromTemplate.findMany({
        orderBy: { createdAt: "desc" },
    });

    if(!homeText) return response.badRequest({ message: "Failed to fetch home text edite" });
    return response.success({ data: homeText });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError();
  }
}



/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";



/**
 * -----------------------------
 * GET /api/home-text
 * ---------------------------- 
 */
export async function GET() {
  try {
    
    const homeText = await prisma.homeTextEdite.findMany({
        orderBy: { createdAt: "desc" },
    });

    if(!homeText) return response.badRequest({ message: "Failed to fetch home text edite" });
    return response.success({ data: homeText });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError();
  }
}




/**
 * ----------------------------- 
 * POST /api/home-text
 * -----------------------------
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { sectionType, title, content } = body;

    if(!sectionType || !content ) return response.badRequest({ message: "Missing required fields" });

    const isExiteSectionType = await prisma.homeTextEdite.findFirst({
        where: {
            sectionType
        }
    });
    
    if(isExiteSectionType) return response.badRequest({ message: "Section type already exists" });

    const result = await prisma.homeTextEdite.create({
        data:{
            sectionType,
            title,
            content
        }
    });

    if(!result) return response.badRequest({ message: "Failed to create home text edite" });

    return response.created({ data: result });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError();
  }
}



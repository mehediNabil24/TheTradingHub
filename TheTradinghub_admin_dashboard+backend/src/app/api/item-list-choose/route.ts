/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";

/**
 * -----------------------------
 * GET /api/home-text/chose-list
 * ---------------------------- 
 */
export async function GET() {
  try {

    const homeText = await prisma.choseList.findMany({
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
 * POST /api/home-text/chose-list
 * -----------------------------
 */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

  
    const { title, description } = body;
    console.log(title,description,'checking description =======>')

    if(!title || !description ) return response.badRequest({ message: "Missing required fields" });

    const result = await prisma.choseList.create({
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



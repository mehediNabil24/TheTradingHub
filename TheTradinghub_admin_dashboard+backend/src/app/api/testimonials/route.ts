/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/testimonials/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { createdAt: "desc" },
    });

    return response.success({ data: testimonials });
  } catch (error: any) {
    console.log(error.message);
    return response.internalError();
  }
}

// app/api/testimonial/route.ts

export async function POST(req: NextRequest) {
  try {
    // Parse multipart/form-data
    const formData = await req.formData();

    // Get JSON field
    const bodyData = formData.get("data");
    const parsedBody = bodyData ? JSON.parse(bodyData.toString()) : {};

    // Get file
    const file = formData.get("image");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: "No file uploaded" },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { message: "Invalid file type" },
        { status: 400 }
      );
    }

    // Save to project root uploads folder
    const uploadDir = path.join(process.cwd(), "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Generate unique filename
    const ext = path.extname(file.name).toLowerCase();
    const newFileName = `IMG_${Date.now()}${ext}`;
    const filePath = path.join(uploadDir, newFileName);

    // Convert file to buffer and save
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(filePath, buffer);

    // URL for serving via API route
    const fileUrl = `${process.env.APP_URL}/api/uploads/${newFileName}`;

    // Save to database
    const newTestimonial = await prisma.testimonial.create({
      data: {
        ...parsedBody,
        imageUrl: fileUrl,
      },
    });

    return NextResponse.json(
      {
        message: "File uploaded successfully",
        data: newTestimonial,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

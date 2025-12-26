/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as response from "@/lib/response";
import bcrypt from "bcryptjs";
import path from "path";
import fs from "fs";

// Utility: save uploaded file to /uploads and return its public path
async function saveUploadedFile(file: File): Promise<string> {
  const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
  if (!allowedTypes.includes(file.type)) {
    throw new Error("Invalid file type. Only JPG and PNG are allowed.");
  }

  const uploadDir = path.join(process.cwd(), "uploads");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const ext = path.extname(file.name).toLowerCase();
  const newFileName = `IMG_${Date.now()}${ext}`;
  const filePath = path.join(uploadDir, newFileName);

  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(filePath, buffer);

  return `${process.env.APP_URL}/api/uploads/${newFileName}`;
}

/**
 * -------------------------------------------
 * GET /api/customer/[id]
 * -------------------------------------------
 */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = (await params).id;
    if (!id) return response.badRequest({ message: "Missing product ID" });

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) return response.notFound({ message: "Product not found" });

    return response.success({
      message: "Product fetched successfully",
      data: product,
    });
  } catch (error: any) {
    console.error("GET /product error:", error);
    return response.internalError({ message: error.message });
  }
}

/**
 * -------------------------------------------
 * PUT /api/update-customer/[id]
 * -------------------------------------------
 */
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {

    const id = (await params).id;

    if (!id) return response.badRequest({ message: "Missing product ID" });

    const formData = await req.formData();
    const bodyData = formData.get("data");
    const file = formData.get("image") as File | null;

    const parsedBody = bodyData ? JSON.parse(bodyData.toString()) : {};

    // Optional: hash password if provided
    if (parsedBody.password) {
      parsedBody.password = await bcrypt.hash(parsedBody.password, 10);
    }

    // Handle optional image upload
    let imageURL: string | undefined;
    if (file) {
      imageURL = await saveUploadedFile(file);
    }

    const updatedData = {
      ...(parsedBody && parsedBody),
      ...(imageURL ? { imageURL } : {}),
    };

    console.log(updatedData, "updatedData ===========>");

    const updatedCustomer = await prisma.accountHolderManagement.update({
      where: { id },
      data: updatedData,
    });

    return response.success({
      message: "Customer updated successfully",
      data: updatedCustomer,
    });
      
  } catch (error: any) {
    console.error("PUT /product error:", error);
    return NextResponse.json(
      { message: error.message || "Failed to update product" },
      { status: 500 }
    );
  }
}

/**
 * -------------------------------------------
 * DELETE /api/customer/[id]
 * -------------------------------------------
 */
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = (await params).id;
    if (!id) return response.badRequest({ message: "Missing product ID" });
    const deletedItem = await prisma.accountHolderManagement.delete({
      where: { id },
    });

    const deletedImage = deletedItem?.orderingIndex;
    
    const findAllUsers = await prisma?.accountHolderManagement.findMany({
      where: {
        orderingIndex: {
          gt: deletedImage,
        },
      },
    });

    findAllUsers.map(async (user) => {
      await prisma.accountHolderManagement.update({
        where: { id: user.id },
        data: { orderingIndex: user.orderingIndex - 1 },
      });
    });

    return response.success({
      message: "Customer deleted successfully",
      data: deletedItem,
    });
  } catch (error: any) {
    console.error("DELETE /product error:", error);
    return response.internalError({ message: error.message });
  }
}


// https://www.dashboard.thetradinghub.com/dashboard/accountConnection



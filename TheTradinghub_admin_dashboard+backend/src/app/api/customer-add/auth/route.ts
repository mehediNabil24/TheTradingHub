/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { compare } from "bcryptjs";
import { config } from "../../../../lib/config";
import { sign } from "jsonwebtoken";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(config.auth.jwtSecret);

export async function POST(req: NextRequest) {
    try {
        const { email, password } = await req.json();

        // Find user by email only
        const existingUser = await prisma.accountHolderManagement.findFirst({
            where: {
                email: {
                    equals: email,
                    mode: "insensitive",
                },
            },
        });

        if (!existingUser) {
            return NextResponse.json(
                { error: "You are not registered" },
                { status: 400 }
            );
        }

        // Verify password
        const isPasswordValid = await compare(password, existingUser.password);
        if (!isPasswordValid) {
            return NextResponse.json(
                { message: "Invalid credentials" },
                { status: 400 }
            );
        }

        // Generate JWT token
        const token = sign(
            {
                userId: existingUser.id,
                role: existingUser.role,
                email: existingUser.email,
            },
            secret as any,
            { expiresIn: "3d" }
        );

        return NextResponse.json({
            message: "Login successful",
            status: 200,
            token,
            user: {
                id: existingUser.id,
                email: existingUser.email,
                role: existingUser.role,
                userUniqueId: existingUser.refUserUniquId,
            },
        });
    } catch (error: any) {
        console.error(error.message);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function GET(req: NextRequest) {
    const token = req.headers.get("authorization");
    console.log(token, "checking token");
    if (!token)
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { payload } = await jwtVerify(token, secret);

    if (!payload) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.accountHolderManagement.findUnique({
        where: { id: payload.userId as any },
        omit: { password: true },
    });

    if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
        message: "User Get  successfully",
        status: 200,
        user,
    });
}

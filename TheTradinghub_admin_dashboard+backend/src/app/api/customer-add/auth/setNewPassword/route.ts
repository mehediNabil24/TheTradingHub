import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { token, newPassword } = await req.json();

    if (!token || !newPassword)
      return NextResponse.json({ success: false, message: "Token and new password required." }, { status: 400 });

    const user = await prisma.accountHolderManagement.findFirst({
      where: {
        resetToken: token,
        resetTokenExpire: { gt: new Date() },
        },
    });

    if (!user)
      return NextResponse.json({ success: false, message: "Invalid or expired token." }, { status: 400 });

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.accountHolderManagement.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        resetToken: null,
        resetTokenExpire: null,
      },
    });

    return NextResponse.json({ success: true, message: "Password reset successfully." });
  } catch (error) {
    console.error("Reset password error:", error);
    return NextResponse.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}

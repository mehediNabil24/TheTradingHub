import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { resetPasswordTemplate } from "@/utils/emailTamplate/verify.template";
import { sendMail } from "@/lib/sendEmail";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email)
      return NextResponse.json({ success: false, message: "Email required." }, { status: 400 });

    const user = await prisma.accountHolderManagement.findFirst({
      where: {
        email: {
          equals: email,
          mode: "insensitive",
        }
      }
    });

    if (!user)
      return NextResponse.json({ success: false, message: "User not found." }, { status: 404 });

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpire = new Date(Date.now() + 1000 * 60 * 15);

    // Save token and expiry in DB
    await prisma.accountHolderManagement.update({
      where: { id: user.id },
      data: {
        resetToken,
        resetTokenExpire,
      },
    });

    // Send reset link by email
    const resetLink = `${process.env.RESET_PASSWORD_URL}/setNewPassword?token=${resetToken}`;

    sendMail({
      to: email,
      subject: "Password Reset Request",
      html: resetPasswordTemplate(resetLink),
    })

    return NextResponse.json({ success: true, message: "Reset email sent successfully." });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}

/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/sendMail/route.ts
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { prisma } from "@/lib/prisma";

// Load environment variables from process.env
// const SMTP_HOST = process.env.SMTP_HOST || "smtp.gmail.com";
// const SMTP_PORT = Number(process.env.SMTP_PORT) || 587;
const SMTP_USER = process.env.SMTP_USER;
// const SMTP_PASS = process.env.SMTP_PASS;

const emailAuthFind = await prisma?.emailAuth.findMany({});

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  auth: {
    user:
      (emailAuthFind[0]?.email?.trim() as string) ||
      "info@fintechstrategies.ai",
    pass:
      (emailAuthFind[0]?.password?.trim() as string) || "loin mhop eukb dqvt",
  },
});

// Helper function to send email (internal, nont exported)
async function sendMail(options: {
  to: string;
  subject: string;
  text?: string;
  html?: string;
  attachments?: { filename: string; path: string; cid?: string }[];
}) {
  try {
    const info = await transporter.sendMail({
      from: `"The Trading Hub" <${SMTP_USER}>`,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
      attachments: options.attachments,
    });

    console.log("Message sent:", info.messageId);
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
}

// POST handler
export async function POST(req: NextRequest) {
  try {
    // Parse JSON body
    const body = await req.json();
    const { email, name, phone, message } = body;

    // 1. Store message in DB
    await prisma?.contact.create({
      data: { name, email, phone, message },
    });

    const emailContent = await prisma.mainContactFromTemplate.findMany({});

    // 2. Send email to admin
    await sendMail({
      to: SMTP_USER || "",
      // to: "mehedinabil13@gmail.com",
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border:1px solid #e5e7eb; border-radius:8px; overflow:hidden;">
          <div style="background: #2563eb; color: #fff; padding: 16px 24px; text-align:center;">
            <h2 style="margin:0;">New Contact Form Submission</h2>
          </div>
          <div style="padding: 20px; background: #f9fafb;">
            <p style="font-size:16px; margin:0 0 12px 0;"><strong>Name:</strong> ${name}</p>
            <p style="font-size:16px; margin:0 0 12px 0;"><strong>Email:</strong> ${email}</p>
            <p style="font-size:16px; margin:0 0 12px 0;"><strong>Phone:</strong> ${phone}</p>
            <p style="font-size:16px; margin:0 0 12px 0;"><strong>Message:</strong><br/> ${message}</p>
          </div>
          <div style="background: #f3f4f6; padding: 12px 20px; text-align:center; font-size:14px; color:#6b7280;">
            <p style="margin:0;">This message was sent from your website contact form.</p>
          </div>
        </div>
      `,
    });

    // 3. Send email to user
    await sendMail({
      to: email,
      // to: "mehedinabil13@gmail.com",
      subject: `We’ve received your message`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin:auto; border:1px solid #e5e7eb; border-radius:8px; overflow:hidden;">
          <div style="background:#260127; color:white; padding:16px 24px; text-align:center;">
            <img src="cid:logo" alt="Company Logo" style="max-width:200px; height:auto;" />
          </div>
          <div>
              ${emailContent[0]?.content}
          </div>
        </div>
      `,
      attachments: [
        { filename: "logo.png", path: "public/logo.png", cid: "logo" },
      ],
    });

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

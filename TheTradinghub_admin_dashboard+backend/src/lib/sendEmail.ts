import nodemailer from "nodemailer";
import { prisma } from "@/lib/prisma";

export async function sendMail(options: {
  to: string;
  subject: string;
  text?: string;
  html?: string;
  attachments?: { filename: string; path: string; cid?: string }[];
}) {


  

const emailAuthFind = await prisma?.emailAuth.findMany({});

if(!emailAuthFind || emailAuthFind.length === 0) return;

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    auth: {
      user: emailAuthFind[0]?.email?.trim() as string || "info@fintechstrategies.ai",
      pass: emailAuthFind[0]?.password?.trim() as string || "loin mhop eukb dqvt",
    },
});

await transporter.sendMail({
    from: `"The Trading Hub"<no-reply@thetradinghub.com>`,
    ...options,
    headers: {
        'Reply-To': 'no-reply@thetradinghub.com',
        'Auto-Submitted': 'auto-generated',
        'X-Auto-Response-Suppress': 'All'
     },
  });

}


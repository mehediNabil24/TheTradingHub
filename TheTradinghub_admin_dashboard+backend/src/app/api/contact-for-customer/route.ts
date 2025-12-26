/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/auth/route.ts
import { jwtVerify } from "jose";
import { config } from "../../../lib/config";
import { NextRequest, NextResponse } from "next/server";
import { contactAdminEmail } from "@/utils/emailTamplate/AdminEmailTemplate";

import { prisma } from "@/lib/prisma";
import path from "path";
import fs from "fs";
import { sendMail } from "@/lib/sendEmail";



const secret = new TextEncoder().encode(config.auth.jwtSecret);

// sending cotanct form email
export async function POST(req: NextRequest) {
  try {

        const formData = await req.formData();
    
        // Get JSON field
        const bodyData = formData.get("data");
        const parsedBody = bodyData ? JSON.parse(bodyData.toString()) : {};
    
        let fileUrl : string  | undefined;

        // Get file
        const file = formData.get("image");
        if ((file instanceof File)) {
        // Validate file type
        const allowedTypes = ["image/png", "image/jpeg", "image/jpg" , "image/gif", "application/pdf"];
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
         fileUrl = `${process.env.APP_URL}/api/uploads/${newFileName}`;

        }

        const newObjectWithImage = {
          ...parsedBody,
          ...(fileUrl && { fileUrl: fileUrl }),
        }
    

    if(!bodyData){
      return NextResponse.json(
        { error: "Provide Authentication data for which you want to add customer" },
        { status: 401 }
      );
    };

    const generateReference = (type: 'ACCOUNT' | 'SUPPORT') => {
      return `${type}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
    };
  
    const referenceNumber = generateReference("SUPPORT");

    // sending email to admin 
      const emailTemplate  = contactAdminEmail({
        firstName: parsedBody.firstName || "Example Name",
        lastName: parsedBody.lastName || "Example Name",
        email: parsedBody.email   || "N/A",
        phone: parsedBody.phone || "N/A",
        subject: parsedBody.subject || "N/A",
        message: parsedBody.message || "N/A",
        referenceNumber: referenceNumber,
        fileUrl: fileUrl || "N/A"
      });

    await sendMail({
        to: process.env.CUSTOMER_SUPPORT || "customersupport@fintechstrategies.ai",
        // to: "mehedinabil13@gmail.com", 
        subject: "New Customer Inquiry",
        html: emailTemplate
    });


    // geting email template dynamically here
    const  emailTemplateGet  = await prisma.emailTemplateTextChange.findMany({});

    if(!emailTemplateGet && emailTemplate.length === 0){
      return NextResponse.json(
        { error: "Failed to get email template" },
        { status: 500 }
      );
    };

    const emailTemplateText = emailTemplateGet[0]?.content;

function renderContent(
  template: string,
  data: Record<string, string>,
  allowedKeys: string[]
) {
  return template.replace(/\{\{(.*?)\}\}/g, (_, key) => {
    // console.log(key,'checking key here ===========>')
    const trimmedKey = key.trim();
    // console.log(trimmedKey,'checking trim key ==========>')

    if (allowedKeys.includes(trimmedKey) && data[trimmedKey]) {
      return data[trimmedKey];
    }

    return "";
  });
}

const htmlContent = renderContent(
  emailTemplateText,
  {
    name: parsedBody.firstName || "Example Name",
    rf: referenceNumber || "N/A",
    logo: "https://thetradinghub.com/api/uploads/IMG_1760492886325.png",
  },
  ["name", "rf", "logo"]
);

// add log here upper section look nice 
const finalHtmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin:auto; border:1px solid #e5e7eb; border-radius:8px; overflow:hidden;">
          <div style="background:#260127; color:white; padding:16px 24px; text-align:center;">
            <img src="cid:logo" alt="Company Logo" style="max-width:200px; height:auto;" />
          </div>
          <div>
              ${htmlContent}
          </div>
        </div>`

    // sending email to customer
    await sendMail({
      to: process.env.ADMIN_EMAIL as string,
      // to:"mehedinabil13@gmail.com" ,
      subject: "Thank You for Contacting Us",
      html: finalHtmlContent
    });

    console.log(htmlContent,'final content after convret')


    const createCustomerFromData = await  prisma?.contactForCustomer.create({
        data:{
            ...newObjectWithImage
        }
    });

    if(!createCustomerFromData){
      return NextResponse.json(
        { error: "Not able to sending Cutomer from for missing somthing" },
        { status: 500 }
      );
    };

    return NextResponse.json({
      message: "Customer added successfully",
      status: 200,
      user: createCustomerFromData,
      template: htmlContent
    });

  } catch (error: unknown) {
    console.log('chekcing plan where ',error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// get Customer 
export async function GET(req:NextRequest) {
    try{

    const token = req.headers.get('authorization');
    if(!token) return NextResponse.json(
      { error: "Unauthorized request Token Provide" },
      { status: 401 }
    )
    
    const { payload } = await jwtVerify(token , secret);

    if(!payload){
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    };

    const user = await prisma?.contactForCustomer.findMany({});

    return NextResponse.json({
      message: "Customer added successfully",
      status: 200,
      user: user
    });

    }catch(error: unknown){
        console.log(error);
        return NextResponse.json(
          { error: "Internal server error" },
          { status: 500 }
        );
    }
}


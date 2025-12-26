// src/app/api/uploads/[filename]/route.ts
import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
	// Extract filename from the URL
	const urlParts = req.nextUrl.pathname.split("/");
	const filename = urlParts[urlParts.length - 1]; // last segment

	const filePath = path.join(process.cwd(), "uploads", filename);

	if (!fs.existsSync(filePath)) {
		return NextResponse.json({ message: "File not found" }, { status: 404 });
	}

	const fileBuffer = fs.readFileSync(filePath);
	const ext = path.extname(filePath).substring(1); // e.g., png, jpeg

	return new NextResponse(fileBuffer, {
		headers: { "Content-Type": `image/${ext}` },
	});
}

/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
 
  const { pathname } = request.nextUrl;

  console.log("Token from cookies:", token);

  // If user has NO token and tries to access dashboard → redirect to login
  if (!token && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // If user HAS a token and tries to access login or register → redirect to dashboard
  if (token && (pathname === "/login" || pathname === "/register")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Otherwise allow
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*", 
    "/dashboard", 
    "/login", 
    "/register"
  ],
};

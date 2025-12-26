/* eslint-disable @typescript-eslint/no-explicit-any */
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { validationSchemas } from "@/lib/validation-schemas";
import * as response from "@/lib/response";
import { TDecodedUser, verifyToken } from "./lib/verify-token";

// Allowed origins for CORS
const ALLOWED_ORIGINS = [
  "https://example.com",
  "https://another-client.com",
  "http://localhost:3000",
  "http://localhost:3009",
  "http://localhost:8000",
  "http://206.162.244.168:3009",
  "https://www.dashboard.thetradinghub.com",
  "https://dashboard.thetradinghub.com",
  "https://www.thetradinghub.com",
  "https://thetradinghub.com"

];

export async function middleware(request: NextRequest) {
    const url = request.nextUrl;
  const hostname = url.hostname;

  if (hostname === "www.thetradinghub.com") {
    url.hostname = "thetradinghub.com";
    return NextResponse.redirect(url, 301);
  } 
  
  const { pathname } = request.nextUrl;
  const method = request.method;
  const origin = request.headers.get("origin") || "*";

  // --- 1. Handle CORS preflight OPTIONS ---
  if (method === "OPTIONS") {
    return new NextResponse(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin)
          ? origin
          : "*",
        "Access-Control-Allow-Methods":
          "GET, POST, PUT, PATCH, DELETE, OPTIONS",
        "Access-Control-Allow-Headers":
          "Content-Type, Authorization, x-user-id, x-user-role",
        "Access-Control-Allow-Credentials": "true",
      },
    });
  }

  // --- 2. Default CORS headers for all responses ---
  const corsHeaders = {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin)
      ? origin
      : "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers":
      "Content-Type, Authorization, x-user-id, x-user-role",
    "Access-Control-Allow-Credentials": "true",
  };

  // --- 3. Handle API routes ---
  if (pathname.startsWith("/api/")) {
    // Public endpoints (skip auth)
    const publicPOST = [
      "/api/verify-token",
      "/api/admin",
      "/api/emailsend",
      "/api/auth/login",
      "/api/auth/change-password",
      "/api/customer-add/auth",
      "/api/customer-add/auth/reset-password",
      "/api/customer-add/auth/setNewPassword",
      "/api/customer-add/auth/change-password",
      "/api/customer-add/auth/forgot-password",
      "/api/auth/forget-pass",
      /^\/api\/admin\/\d+$/,
    ];

    if (
      (method === "GET" && pathname !== "/api/admin") ||
      (method === "PATCH" && !pathname.startsWith("/api/admin"))
    ) {
      const res = NextResponse.next();
      Object.entries(corsHeaders).forEach(([k, v]) => res.headers.set(k, v));
      return res;
    }

    if (
      method === "POST" &&
      (publicPOST.includes(pathname) ||
        publicPOST.some((pattern) =>
          pattern instanceof RegExp ? pattern.test(pathname) : false
        ))
    ) {
      const res = NextResponse.next();
      Object.entries(corsHeaders).forEach(([k, v]) => res.headers.set(k, v));
      return res;
    }

    // Validation for POST/PUT if schema exists
    if (
      (method === "POST" || method === "PUT") &&
      validationSchemas[pathname as keyof typeof validationSchemas]
    ) {
      // TODO: Implement validation logic here
      // const body = await parseRequestBody(request);
      // const validationResult = validateRequest(body, validationSchemas[pathname as keyof typeof validationSchemas]);
      // if (validationResult && !validationResult.success) {
      //   return NextResponse.json({ success: false, error: validationResult.error, details: validationResult.details }, { status: 400 });
      // }
    }

    // Require authentication for other POST/PUT/DELETE requests
    const authHeader = request.headers.get("authorization");
    if (!authHeader) {
      return response.unauthorized({
        message: "Unauthorized: No token provided",
      });
    }

    const tokenData = (await verifyToken(authHeader)) as TDecodedUser;
    if (!tokenData) {
      return response.unauthorized({ message: "Unauthorized: Invalid token" });
    }

    // Attach user info to request headers
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-id", tokenData.userId);
    requestHeaders.set("x-user-role", tokenData.role);

    const res = NextResponse.next({ request: { headers: requestHeaders } });
    Object.entries(corsHeaders).forEach(([k, v]) => res.headers.set(k, v));
    return res;
  }

  // --- 4. Handle Dashboard routes ---
  if (pathname.startsWith("/dashboard")) {
    const token = request.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const tokenData = await verifyToken(token);
    if (!tokenData) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const res = NextResponse.next();
    Object.entries(corsHeaders).forEach(([k, v]) => res.headers.set(k, v));
    return res;
  }

  // --- 5. All other routes ---
  const res = NextResponse.next();
  Object.entries(corsHeaders).forEach(([k, v]) => res.headers.set(k, v));
  return res;
}

// Apply middleware to API and Dashboard routes
export const config = {
  matcher: ["/api/:path*", "/dashboard/:path*", "/dashboard"],
};

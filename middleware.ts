import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Check if request is for /request-a-call with query parameters
  if (
    request.nextUrl.pathname === "/request-a-call" &&
    request.nextUrl.search !== ""
  ) {
    // Redirect to clean URL without query parameters
    const cleanUrl = new URL("/request-a-call", request.url);
    return NextResponse.redirect(cleanUrl, 301); // Permanent redirect
  }

  return NextResponse.next();
}

// Configure which paths the middleware runs on
export const config = {
  matcher: "/request-a-call",
};

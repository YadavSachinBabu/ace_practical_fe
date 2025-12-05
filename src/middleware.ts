import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("access_token")?.value;
  const { pathname } = req.nextUrl;

  const publicRoutes = ["/login", "/register"];
  const protectedRoutes = ["/tasks", "/dashboard"];

  if (pathname === "/") {
    if (token) {
      return NextResponse.redirect(new URL("/tasks", req.url));
    } else {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  if (token && publicRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/tasks", req.url));
  }

  if (!token && protectedRoutes.some((r) => pathname.startsWith(r))) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/register", "/tasks/:path*", "/dashboard/:path*"],
};

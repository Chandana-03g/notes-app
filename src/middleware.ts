import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const isLoggedIn = !!token;
  const { pathname } = req.nextUrl;

  //  Not logged in → block notes
  if (!isLoggedIn && pathname.startsWith("/notes")) {
    return NextResponse.redirect(new URL("/signup", req.url));
  }

  //  Logged in → block signup
  if (isLoggedIn && pathname.startsWith("/signup")) {
    return NextResponse.redirect(new URL("/notes", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/notes/:path*", "/signup"],
};

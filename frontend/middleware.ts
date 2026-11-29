import { NextRequest, NextResponse } from "next/server";
import { SERMON_COOKIE, isValidSermonToken } from "@/lib/sermonAuth";

/** Sermons are members-only: anyone without a valid cookie is sent to the login page. */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/sermons/login")) return NextResponse.next();

  if (await isValidSermonToken(req.cookies.get(SERMON_COOKIE)?.value)) {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.pathname = "/sermons/login/";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/sermons", "/sermons/:path*"],
};

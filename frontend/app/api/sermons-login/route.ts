import { NextRequest, NextResponse } from "next/server";
import {
  SERMON_COOKIE,
  SERMON_COOKIE_MAX_AGE,
  checkSermonPassword,
  expectedSermonToken,
} from "@/lib/sermonAuth";

// Plain HTML form POST (works without JavaScript). 303 turns the redirect into a GET.
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const attempt = String(form.get("password") ?? "");

  if (!(await checkSermonPassword(attempt))) {
    return NextResponse.redirect(new URL("/sermons/login/?error=1", req.url), 303);
  }

  const res = NextResponse.redirect(new URL("/sermons/", req.url), 303);
  res.cookies.set(SERMON_COOKIE, (await expectedSermonToken())!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SERMON_COOKIE_MAX_AGE,
  });
  return res;
}

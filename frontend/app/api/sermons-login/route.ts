import { NextRequest, NextResponse } from "next/server";
import {
  SERMON_COOKIE,
  SERMON_COOKIE_MAX_AGE,
  checkSermonPassword,
  expectedSermonToken,
} from "@/lib/sermonAuth";

// Plain HTML form POST (works without JavaScript). 303 turns the redirect into a GET.
// Relative Location: behind a proxy (Railway, Docker) req.url carries the
// container's internal host, so an absolute redirect would send people there.
function seeOther(path: string) {
  return new NextResponse(null, { status: 303, headers: { Location: path } });
}

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const attempt = String(form.get("password") ?? "");

  if (!(await checkSermonPassword(attempt))) {
    return seeOther("/sermons/login/?error=1");
  }

  const res = seeOther("/sermons/");
  res.cookies.set(SERMON_COOKIE, (await expectedSermonToken())!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SERMON_COOKIE_MAX_AGE,
  });
  return res;
}

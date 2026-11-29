import { NextResponse } from "next/server";
import { SERMON_COOKIE } from "@/lib/sermonAuth";

// Relative Location: behind a proxy (Railway, Docker) req.url carries the
// container's internal host, so an absolute redirect would send people there.
function seeOther(path: string) {
  return new NextResponse(null, { status: 303, headers: { Location: path } });
}

export async function POST() {
  const res = seeOther("/");
  res.cookies.set(SERMON_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}

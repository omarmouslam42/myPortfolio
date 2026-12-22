import { NextResponse, type NextRequest } from "next/server";

/**
 * Visitors whose browser prefers Arabic land on /ar the first time they open the site.
 * Once they pick a language with the switch in the header, a cookie remembers it.
 */
export function proxy(request: NextRequest) {
  if (request.cookies.has("lang")) return;
  const first = request.headers.get("accept-language")?.split(",")[0]?.trim().toLowerCase() ?? "";
  if (!first.startsWith("ar")) return;
  const url = request.nextUrl.clone();
  url.pathname = "/ar";
  return NextResponse.redirect(url);
}

export const config = { matcher: "/" };

import { NextRequest, NextResponse } from "next/server"

// SEO-009: hostname handling.
//
// 1. Traffic that reaches the app on the default Azure hostname is sent to the
//    canonical site with a 301, so the Azure address is never served or indexed.
// 2. Origin protection (optional, off until ORIGIN_AUTH_SECRET is set): Cloudflare
//    adds the X-Origin-Auth header to every request it sends to the origin. Any
//    other request for a real site hostname is refused with 403.
//
// Set ORIGIN_AUTH_SECRET in the Azure app settings only after the Cloudflare
// Transform Rule that adds the header is live, or the site will return 403.
const ORIGIN_AUTH_HEADER = "x-origin-auth"

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase()

  if (host.endsWith(".azurewebsites.net")) {
    const { pathname, search } = request.nextUrl
    return NextResponse.redirect(`https://ivyproschool.com${pathname}${search}`, 301)
  }

  const secret = process.env.ORIGIN_AUTH_SECRET
  if (secret) {
    const sent = request.headers.get(ORIGIN_AUTH_HEADER) || ""
    if (!safeEqual(sent, secret)) {
      return new NextResponse("Forbidden", {
        status: 403,
        headers: { "Cache-Control": "no-store" },
      })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
}

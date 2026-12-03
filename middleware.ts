import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export default auth((request) => {
  if (!request.auth) {
    const callbackUrl = encodeURIComponent(request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(new URL(`/login?callbackUrl=${callbackUrl}`, request.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/account/:path*", "/orders/:path*", "/wishlist/:path*", "/cart/:path*", "/checkout/:path*"],
};

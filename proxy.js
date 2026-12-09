import { auth } from "./auth.js";
import { NextResponse } from "next/server";

export const proxy = auth((request) => {
  if (!request.auth?.user) {
    return NextResponse.redirect(new URL("/", request.url));
  }
});

export const config = {
  matcher: ["/app/:path*"],
};

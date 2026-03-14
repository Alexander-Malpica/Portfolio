import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const lang = request.cookies.get("lang")?.value;
  const response = NextResponse.next();
  if (!lang) {
    response.cookies.set("lang", "en");
  }
  return response;
}

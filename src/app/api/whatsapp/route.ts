import { NextResponse } from "next/server"

export function GET(request: Request) {
  const message = new URL(request.url).searchParams.get("text")
  const destination = new URL("https://wa.me/919867760075")
  if (message) destination.searchParams.set("text", message)

  return NextResponse.redirect(destination, {
    headers: { "Cache-Control": "no-store" },
  })
}

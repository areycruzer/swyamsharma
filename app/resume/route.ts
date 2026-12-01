import { GET as redirectLink } from "@/app/go/[slug]/route";
import type { NextRequest } from "next/server";

export function GET(request: NextRequest) {
  return redirectLink(request, { params: Promise.resolve({ slug: "resume" }) });
}

import { renderOgCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const alt = "Swyam Sharma, software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgCard("Swyam Sharma");
}

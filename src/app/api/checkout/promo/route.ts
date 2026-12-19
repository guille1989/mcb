import { NextResponse } from "next/server";
import { findPromo } from "@/lib/promo";

// Lets the checkout show the discount before paying; the session route checks the code again.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const promo = findPromo(body?.code);
  if (!promo) return NextResponse.json({ error: "Invalid code" }, { status: 404 });
  return NextResponse.json(promo, { headers: { "Cache-Control": "private, no-store" } });
}

import { NextResponse } from "next/server";
import { rapport } from "@/lib/statut";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await rapport(), {
    headers: { "Cache-Control": "public, max-age=30" },
  });
}

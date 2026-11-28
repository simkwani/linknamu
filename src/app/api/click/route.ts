import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getClicks, recordClick } from "@/lib/clicks";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { id } = await req.json().catch(() => ({ id: null }));
  if (!links.some((l) => l.id === id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }
  await recordClick(id);
  return NextResponse.json({ ok: true });
}

// 링크별 클릭 수 조회: GET /api/click
export async function GET() {
  return NextResponse.json(await getClicks());
}

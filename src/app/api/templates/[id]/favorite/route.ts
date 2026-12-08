import { decodeSession } from "@/lib/session";
import { toggleFavorite } from "@/lib/store";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(_request: Request, context: { params: Promise<{ id: string }> }) {
  const jar = await cookies();
  const session = decodeSession(jar.get("qb_session")?.value);
  if (!session) return NextResponse.json({ error: "Нужно войти" }, { status: 401 });
  const { id } = await context.params;
  const template = toggleFavorite(id, session.email);
  if (!template) return NextResponse.json({ error: "Шаблон не найден" }, { status: 404 });
  return NextResponse.json({ template });
}

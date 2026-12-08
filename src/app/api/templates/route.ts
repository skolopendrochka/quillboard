import { decodeSession } from "@/lib/session";
import { createTemplate, visibleTemplates } from "@/lib/store";
import { filterTemplates } from "@/lib/search";
import { hasErrors, validateTemplate } from "@/lib/validate";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const jar = await cookies();
  const session = decodeSession(jar.get("qb_session")?.value);
  const query = new URL(request.url).searchParams.get("q") ?? "";
  const templates = filterTemplates(visibleTemplates(session?.email), query);
  return NextResponse.json({ templates });
}

export async function POST(request: Request) {
  const jar = await cookies();
  const session = decodeSession(jar.get("qb_session")?.value);
  if (!session) return NextResponse.json({ error: "Нужно войти" }, { status: 401 });
  const body = (await request.json()) as {
    title?: string;
    technique?: string;
    body?: string;
    visibility?: "public" | "private";
  };
  const errors = validateTemplate(body);
  if (hasErrors(errors)) return NextResponse.json({ errors }, { status: 400 });
  const template = createTemplate({
    title: body.title ?? "",
    technique: body.technique ?? "",
    body: body.body ?? "",
    visibility: body.visibility === "private" ? "private" : "public",
    author: session,
  });
  return NextResponse.json({ template }, { status: 201 });
}

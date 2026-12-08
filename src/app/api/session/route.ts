import { decodeSession, encodeSession } from "@/lib/session";
import { loginAccount, registerAccount } from "@/lib/store";
import { hasErrors, validateLogin, validateRegistration } from "@/lib/validate";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const WEEK = 60 * 60 * 24 * 7;

export async function GET() {
  const jar = await cookies();
  const session = decodeSession(jar.get("qb_session")?.value);
  if (!session) return NextResponse.json({ account: null });
  return NextResponse.json({ account: { email: session.email, name: session.name } });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    mode?: string;
    name?: string;
    email?: string;
    password?: string;
    confirm?: string;
  };
  if (body.mode === "register") {
    const errors = validateRegistration(body);
    if (hasErrors(errors)) return NextResponse.json({ errors }, { status: 400 });
    const account = registerAccount(body.name ?? "", body.email ?? "", body.password ?? "");
    if ("error" in account) return NextResponse.json({ errors: { email: account.error } }, { status: 400 });
    return withSession(account);
  }
  const errors = validateLogin(body);
  if (hasErrors(errors)) return NextResponse.json({ errors }, { status: 400 });
  const account = loginAccount(body.email ?? "", body.password ?? "");
  if (!account) return NextResponse.json({ errors: { password: "Почта или пароль не подходят" } }, { status: 401 });
  return withSession(account);
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("qb_session", "", { httpOnly: true, path: "/", maxAge: 0 });
  return response;
}

function withSession(account: { name: string; email: string }) {
  const token = encodeSession({ ...account, exp: Date.now() + WEEK * 1000 });
  const response = NextResponse.json({ account });
  response.cookies.set("qb_session", token, { httpOnly: true, sameSite: "lax", path: "/", maxAge: WEEK });
  return response;
}

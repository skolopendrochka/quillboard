import { mkdirSync, readFileSync, writeFileSync, existsSync } from "fs";
import path from "path";
import { demoAccount, seedTemplates } from "./seed";
import { hashPassword } from "./session";
import type { Account, BoardState, PromptTemplate, PublicAccount, TemplateVisibility } from "./types";

function storePath(): string {
  return process.env.QUILLBOARD_STORE ?? path.join(process.cwd(), "data", "board.json");
}

function emptyBoard(): BoardState {
  return { accounts: [demoAccount()], templates: seedTemplates() };
}

export function readBoard(): BoardState {
  const file = storePath();
  if (!existsSync(file)) return emptyBoard();
  const parsed = JSON.parse(readFileSync(file, "utf8")) as BoardState;
  if (!parsed.accounts?.length) parsed.accounts = [demoAccount()];
  if (!parsed.templates) parsed.templates = [];
  return parsed;
}

export function writeBoard(board: BoardState): void {
  const file = storePath();
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(board, null, 2));
}

export function toPublicAccount(account: Account): PublicAccount {
  return { name: account.name, email: account.email };
}

export function loginAccount(email: string, password: string): PublicAccount | null {
  const account = readBoard().accounts.find((item) => item.email === email.trim().toLowerCase());
  if (!account || account.passwordHash !== hashPassword(password)) return null;
  return toPublicAccount(account);
}

export function registerAccount(name: string, email: string, password: string): PublicAccount | { error: string } {
  const board = readBoard();
  const normalized = email.trim().toLowerCase();
  if (board.accounts.some((item) => item.email === normalized)) {
    return { error: "Такая почта уже зарегистрирована" };
  }
  const account: Account = {
    name: name.trim(),
    email: normalized,
    passwordHash: hashPassword(password),
  };
  board.accounts.push(account);
  writeBoard(board);
  return toPublicAccount(account);
}

export function visibleTemplates(email?: string): PromptTemplate[] {
  return readBoard()
    .templates.filter((item) => item.visibility === "public" || item.authorEmail === email)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function findTemplate(id: string, email?: string): PromptTemplate | null {
  return visibleTemplates(email).find((item) => item.id === id) ?? null;
}

export function createTemplate(input: {
  title: string;
  technique: string;
  body: string;
  visibility: TemplateVisibility;
  author: PublicAccount;
}): PromptTemplate {
  const board = readBoard();
  const template: PromptTemplate = {
    id: `qb-${Date.now().toString(36)}`,
    title: input.title.trim(),
    technique: input.technique,
    body: input.body,
    visibility: input.visibility,
    authorEmail: input.author.email,
    authorName: input.author.name,
    createdAt: new Date().toISOString(),
    favoriteOf: [],
  };
  board.templates.push(template);
  writeBoard(board);
  return template;
}

export function toggleFavorite(id: string, email: string): PromptTemplate | null {
  const board = readBoard();
  const template = board.templates.find((item) => item.id === id);
  if (!template) return null;
  if (template.visibility === "private" && template.authorEmail !== email) return null;
  const marked = new Set(template.favoriteOf);
  if (marked.has(email)) marked.delete(email);
  else marked.add(email);
  template.favoriteOf = [...marked];
  writeBoard(board);
  return template;
}

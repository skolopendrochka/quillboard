import { decodeSession, encodeSession, hashPassword } from "./session";
import { describe, expect, it } from "vitest";

describe("session", () => {
  it("round-trips a payload", () => {
    const token = encodeSession({ email: "reader@quillboard.dev", name: "Кира", exp: Date.now() + 1000 });
    expect(decodeSession(token)?.email).toBe("reader@quillboard.dev");
  });

  it("rejects a tampered token and an expired one", () => {
    expect(decodeSession("abc.def")).toBeNull();
    const expired = encodeSession({ email: "a@b.c", name: "A", exp: Date.now() - 1000 });
    expect(decodeSession(expired)).toBeNull();
  });

  it("hashes the same password stably", () => {
    expect(hashPassword("Inkline-48")).toBe(hashPassword("Inkline-48"));
  });
});

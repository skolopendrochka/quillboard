import { findTechnique, TECHNIQUES } from "./catalog";
import { describe, expect, it } from "vitest";

describe("catalog", () => {
  it("finds a technique and misses an unknown slug", () => {
    expect(findTechnique(TECHNIQUES[0].slug)?.title).toBe(TECHNIQUES[0].title);
    expect(findTechnique("missing")).toBeUndefined();
  });
});

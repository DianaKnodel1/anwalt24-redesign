import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const caddy = readFileSync("deploy/Caddyfile", "utf8");

describe("VPS domain assignments", () => {
  it("serves My Immo2Immo on the purchased .com domain", () => {
    expect(caddy).toMatch(/neueszuhause24\.com\s*\{[^}]*reverse_proxy immo2immo:3000/);
    expect(caddy).toContain("redir https://neueszuhause24.com{uri} permanent");
  });

  it("does not configure the .de domain the user does not own", () => {
    expect(caddy).not.toContain("neueszuhause24.de");
  });
});
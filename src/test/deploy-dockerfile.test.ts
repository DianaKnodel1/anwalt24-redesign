import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const dockerfile = readFileSync("deploy/Dockerfile", "utf8");

describe("VPS build tool installation", () => {
  it("copies the official Bun binary before installing locked dependencies", () => {
    const binary = "COPY --from=oven/bun:1 /usr/local/bin/bun /usr/local/bin/bun";
    const install = "RUN bun install --frozen-lockfile";
    expect(dockerfile).toContain(binary);
    expect(dockerfile).toContain(install);
    expect(dockerfile.indexOf(binary)).toBeLessThan(dockerfile.indexOf(install));
    expect(dockerfile).not.toMatch(/npm install[^\n]*--global bun/);
  });
});
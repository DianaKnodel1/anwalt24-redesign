import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const dockerfile = readFileSync("deploy/Dockerfile", "utf8");

describe("VPS build tool installation", () => {
  it("updates npm before dependency resolution to avoid the npm 10 edgesOut crash", () => {
    const upgrade = "RUN npm install --global npm@11 --no-audit --no-fund";
    const install = "RUN npm install --include=optional --no-audit --no-fund";
    expect(dockerfile).toContain(upgrade);
    expect(dockerfile).toContain(install);
    expect(dockerfile.indexOf(upgrade)).toBeLessThan(dockerfile.indexOf(install));
  });

  it("installs dependencies without requiring Bun on the legacy VPS CPU", () => {
    const manifest = "COPY package.json ./";
    const install = "RUN npm install --include=optional --no-audit --no-fund";
    expect(dockerfile).toContain(manifest);
    expect(dockerfile).toContain(install);
    expect(dockerfile.indexOf(manifest)).toBeLessThan(dockerfile.indexOf(install));
    expect(dockerfile).not.toContain("oven/bun");
    expect(dockerfile).not.toMatch(/RUN[^\n]*\bbun\b/);
    expect(dockerfile).toContain('CMD ["node", ".output/server/index.mjs"]');
  });
});
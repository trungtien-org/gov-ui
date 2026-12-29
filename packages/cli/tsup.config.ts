import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "tsup";

function copyDir(src: string, dest: string) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  target: "node22",
  clean: true,
  dts: false,
  banner: {
    js: "#!/usr/bin/env node",
  },
  async onSuccess() {
    const repoRoot = path.resolve(process.cwd(), "..", "..");
    const distAssets = path.resolve(process.cwd(), "dist", "assets");
    fs.rmSync(distAssets, { recursive: true, force: true });
    copyDir(path.join(repoRoot, "apps", "web", "public", "r"), path.join(distAssets, "r"));
    copyDir(path.join(repoRoot, "skills"), path.join(distAssets, "skills"));
  },
});

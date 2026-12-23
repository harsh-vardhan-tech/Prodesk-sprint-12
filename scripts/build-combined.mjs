import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const trackADir = path.join(rootDir, "track-a");
const trackBFrontendDir = path.join(rootDir, "track-b", "frontend");

fs.rmSync(distDir, { recursive: true, force: true });

console.log("Building Track A (Storybook)...");
execSync("npm run build-storybook", {
  cwd: trackADir,
  stdio: "inherit"
});

console.log("Building Track B Frontend (Vite)...");
execSync("npm run build", {
  cwd: trackBFrontendDir,
  stdio: "inherit",
  env: {
    ...process.env,
    VITE_BASE_PATH: "/chat/"
  }
});

fs.mkdirSync(distDir, { recursive: true });
fs.cpSync(path.join(trackADir, "storybook-static"), distDir, { recursive: true });

const chatOutDir = path.join(distDir, "chat");
fs.mkdirSync(chatOutDir, { recursive: true });
fs.cpSync(path.join(trackBFrontendDir, "dist"), chatOutDir, { recursive: true });

console.log("Combined build ready in dist/ (Storybook at / and Chat at /chat/)");

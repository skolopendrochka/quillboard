import { spawn } from "child_process";
import { mkdirSync, writeFileSync } from "fs";

const lighthouse = (await import("lighthouse")).default;
const chromeLauncher = await import("chrome-launcher");

const port = 3310;
const server = spawn("npm", ["run", "start", "--", "--port", String(port)], {
  stdio: "inherit",
  shell: true,
  env: process.env,
});

async function waitForServer() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}`);
      if (response.ok) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error("Server did not start");
}

await waitForServer();
const chrome = await chromeLauncher.launch({
  chromePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  chromeFlags: ["--headless", "--no-sandbox", "--disable-gpu"],
});
const result = await lighthouse(`http://127.0.0.1:${port}`, {
  port: chrome.port,
  onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
});
const scores = Object.fromEntries(
  Object.entries(result.lhr.categories).map(([key, category]) => [key, Math.round(category.score * 100)]),
);
mkdirSync("docs/lighthouse", { recursive: true });
writeFileSync("docs/lighthouse/report.json", JSON.stringify({ scores, fetchedAt: new Date().toISOString() }, null, 2));
writeFileSync(
  "docs/lighthouse.md",
  `# Lighthouse\n\nПроверено ${new Date().toISOString()} на главной странице production-сборки.\n\n| Категория | Балл |\n| --- | --- |\n${Object.entries(scores)
    .map(([key, value]) => `| ${key} | ${value} |`)
    .join("\n")}\n\nСборка Next.js включает tree-shaking. Редактор промпта и предпросмотр песочницы подключены через \`next/dynamic\`.\n`,
);
console.log(scores);
await chrome.kill();
server.kill();
process.exit(Object.values(scores).every((score) => score >= 90) ? 0 : 1);

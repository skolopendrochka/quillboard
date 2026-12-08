import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  timeout: 60000,
  use: {
    baseURL: "http://127.0.0.1:3210",
    channel: "msedge",
    permissions: ["clipboard-read", "clipboard-write"],
  },
  webServer: {
    command: "npm run dev -- --port 3210",
    url: "http://127.0.0.1:3210",
    reuseExistingServer: false,
    env: {
      ...process.env,
      QUILLBOARD_STORE: "data/e2e-board.json",
    },
  },
});

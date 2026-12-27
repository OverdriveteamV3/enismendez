import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "../public/projects");

async function shot(page, file) {
  await page.screenshot({ path: path.join(outDir, file), fullPage: false });
  console.log("wrote", file);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

await mkdir(outDir, { recursive: true });

await page.goto(
  "https://overbudget-my-dollar-a-day-server.vercel.app?_vercel_share=6pWNvQ08cCSYZf8XvClPyBfvX0tyqkSx",
  { waitUntil: "networkidle", timeout: 60000 },
);
await page.waitForTimeout(2000);
await shot(page, "overbudget-os.png");

await page.goto(
  "https://roadmap-rho-dusky.vercel.app/roadmap.html?_vercel_share=BA41bKTo5W7WzwQhBkMqOK4BqdZv4Xja#/login",
  { waitUntil: "networkidle", timeout: 60000 },
);
await page.getByRole("button", { name: "Continue as guest" }).click();
await page.waitForTimeout(3500);
await shot(page, "roadmapp.png");

await page.goto(
  "https://titan-connect-pi.vercel.app/?_vercel_share=UkWG3pa06fTmz3JJkHZRr0sWoW2UzcJR",
  { waitUntil: "networkidle", timeout: 60000 },
);
await page.getByRole("heading", { name: "Member dashboard preview" }).scrollIntoViewIfNeeded();
await page.waitForTimeout(1500);
await shot(page, "titan-connective.png");

await page.goto(
  "https://stryker-green.vercel.app/?_vercel_share=UsiWUQU3Oj6p27sF9vQHN2dXc4Qvb8T8",
  { waitUntil: "networkidle", timeout: 60000 },
);
await page.getByPlaceholder("Name").fill("Portfolio Demo");
await page.getByRole("button", { name: "Create profile" }).click();
await page.waitForTimeout(3000);
await shot(page, "stryker-app.png");

await browser.close();
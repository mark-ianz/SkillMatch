import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const out = path.resolve("artifacts/redesign-c");
const base = "http://localhost:3000/lab/c";

(async () => {
  await fs.mkdir(out, { recursive: true });
  for (const file of await fs.readdir(out)) {
    if (file.endsWith(".webm")) await fs.rm(path.join(out, file));
  }
  const browser = await chromium.launch({ headless: true });
  const layouts = [
    { name: "1440", width: 1440, height: 1000 },
    { name: "393", width: 393, height: 852 },
    { name: "320", width: 320, height: 720 },
  ];
  for (const size of layouts) {
    const page = await browser.newPage({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1 });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.waitForTimeout(650);
    const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    if (overflow.sw > overflow.cw) throw new Error(`${size.name}px horizontal overflow: ${JSON.stringify(overflow)}`);
    const mid = await page.locator(".z-pin-section").evaluate((el) => window.scrollY + el.getBoundingClientRect().top + el.offsetHeight * 0.45);
    const low = await page.locator(".z-skills").evaluate((el) => window.scrollY + el.getBoundingClientRect().top + 80);
    for (const [label, y] of [["top", 0], ["mid-pin", mid], ["lower", low]]) {
      await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
      await page.waitForTimeout(450);
      await page.screenshot({ path: path.join(out, `c-${size.name}-${label}.png`), fullPage: false });
    }
    await page.close();
  }

  const videoContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, recordVideo: { dir: out, size: { width: 1440, height: 1000 } } });
  const videoPage = await videoContext.newPage();
  const video = videoPage.video();
  await videoPage.goto(base, { waitUntil: "networkidle" });
  await videoPage.waitForTimeout(700);
  const max = await videoPage.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let y = 0; y <= max; y += 90) {
    await videoPage.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
    await videoPage.waitForTimeout(38);
  }
  await videoPage.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await videoPage.waitForTimeout(300);
  await videoContext.close();
  const videoPath = await video.path();
  await fs.rename(videoPath, path.join(out, "c-scrollthrough-1440.webm"));
  await browser.close();
  console.log(out);
})().catch((error) => { console.error(error); process.exit(1); });

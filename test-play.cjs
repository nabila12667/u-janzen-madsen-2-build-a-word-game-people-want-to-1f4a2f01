// Playwright smoke test for WORD CASCADE.
// Loads out/index.html, asserts zero page errors and zero failed requests,
// plays with real mouse/keyboard input, and writes 4 screenshots (1280x800)
// to screenshots/: title, gameplay, combo, game-over.
// Run: node test-play.cjs  (playwright-core + the cached Chromium build)
const { chromium } = require("/home/hatch/.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = __dirname;
const OUT = path.join(ROOT, "out", "index.html");
const SHOTS = path.join(ROOT, "screenshots");
const CHROME = "/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failures = 0;
function check(name, ok, extra) {
  console.log((ok ? "PASS" : "FAIL") + "  " + name + (extra !== undefined ? "  (" + extra + ")" : ""));
  if (!ok) failures++;
}

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const errors = [];
  const failedReqs = [];
  const browser = await chromium.launch({
    executablePath: CHROME,
    args: ["--autoplay-policy=no-user-gesture-required", "--no-sandbox"],
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });
  page.on("requestfailed", (r) => failedReqs.push(r.url() + " :: " + (r.failure() || {}).errorText));

  await page.goto("file://" + OUT);
  await sleep(900);

  check("title screen visible", await page.evaluate(() => window.__wc.state === "title"));
  await page.screenshot({ path: path.join(SHOTS, "01-title.png") });

  // Start Blitz via a real click on the mode button.
  await page.click('.mode-btn[data-mode="blitz"]');
  await sleep(500);
  check("blitz started", await page.evaluate(() => window.__wc.state === "playing" && window.__wc.mode === "blitz"));
  check("timer is 90s", await page.evaluate(() => window.__wc.timeLeft <= 90 && window.__wc.timeLeft >= 88), "timeLeft=" + await page.evaluate(() => window.__wc.timeLeft));

  async function tileCenter(r, c) {
    return page.evaluate(([r, c]) => {
      const el = document.querySelector('[data-r="' + r + '"][data-c="' + c + '"]');
      const b = el.getBoundingClientRect();
      return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
    }, [r, c]);
  }
  // Drag-select a real word found on the board, but pause mid-drag for shot 02.
  const found = await page.evaluate(() => window.__wc.findWord());
  check("a valid word exists on the board", !!found, found ? found.word : "none");
  const pathCells = found.path;
  const first = await tileCenter(pathCells[0].r, pathCells[0].c);
  await page.mouse.move(first.x, first.y);
  await page.mouse.down();
  const second = await tileCenter(pathCells[1].r, pathCells[1].c);
  await page.mouse.move(second.x, second.y, { steps: 5 });
  await sleep(250);
  check("mid-drag selection shows word", await page.evaluate(() => window.__wc.selection.length === 2));
  await page.screenshot({ path: path.join(SHOTS, "02-gameplay.png") });
  for (let i = 2; i < pathCells.length; i++) {
    const p = await tileCenter(pathCells[i].r, pathCells[i].c);
    await page.mouse.move(p.x, p.y, { steps: 5 });
    await sleep(60);
  }
  const scoreBefore = await page.evaluate(() => window.__wc.score);
  await page.mouse.up();
  await sleep(600); // let the cascade finish
  const scoreAfter = await page.evaluate(() => window.__wc.score);
  check("score increases after submitting a real word", scoreAfter > scoreBefore, scoreBefore + " -> " + scoreAfter);
  check("word counted", await page.evaluate(() => window.__wc.wordsFound === 1));

  // Second word -> combo grows; use Hint to show a glowing word for shot 03.
  const found2 = await page.evaluate(() => window.__wc.findWord());
  if (found2) {
    const p0 = await tileCenter(found2.path[0].r, found2.path[0].c);
    await page.mouse.move(p0.x, p0.y);
    await page.mouse.down();
    for (let i = 1; i < found2.path.length; i++) {
      const p = await tileCenter(found2.path[i].r, found2.path[i].c);
      await page.mouse.move(p.x, p.y, { steps: 5 });
      await sleep(50);
    }
    await page.mouse.up();
    await sleep(600);
  }
  check("combo active after 2nd word", await page.evaluate(() => window.__wc.combo >= 2), "combo=" + await page.evaluate(() => window.__wc.combo));
  // Hint: lights up a valid word (particles/bonus visible in the shot).
  await page.click("#btnHint");
  await sleep(700);
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(150);
  await page.screenshot({ path: path.join(SHOTS, "03-combo.png") });

  // Invalid word: find 3 adjacent tiles that do NOT form a dictionary word.
  const bad = await page.evaluate(() => {
    const b = window.__wc.boardLetters();
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 4; c++) {
        const cells = [{ r, c }, { r, c: c + 1 }, { r, c: c + 2 }];
        const w = cells.map((cc) => b[cc.r][cc.c]).join("");
        if (!window.__wc.isWord(w)) return cells;
      }
      for (let c = 0; c < 6; c++) {
        if (r >= 5) break;
        const cells = [{ r, c }, { r: r + 1, c }, { r: r + 1, c: c + 1 > 5 ? c : c + 1 }];
        const w = cells.map((cc) => b[cc.r][cc.c]).join("");
        if (!window.__wc.isWord(w)) return cells;
      }
    }
    return null;
  });
  check("found a guaranteed non-word triple", !!bad);
  const badWord = await page.evaluate((cells) => {
    const b = window.__wc.boardLetters();
    return cells.map((cc) => b[cc.r][cc.c]).join("");
  }, bad);
  const scoreBeforeBad = await page.evaluate(() => window.__wc.score);
  const comboBeforeBad = await page.evaluate(() => window.__wc.combo);
  const b0 = await tileCenter(bad[0].r, bad[0].c);
  await page.mouse.move(b0.x, b0.y);
  await page.mouse.down();
  for (let i = 1; i < bad.length; i++) {
    const p = await tileCenter(bad[i].r, bad[i].c);
    await page.mouse.move(p.x, p.y, { steps: 5 });
    await sleep(50);
  }
  await page.mouse.up();
  await sleep(500);
  const scoreAfterBad = await page.evaluate(() => window.__wc.score);
  const comboAfterBad = await page.evaluate(() => window.__wc.combo);
  const infoAfterBad = await page.evaluate(() => document.getElementById("curInfo").textContent);
  console.log("invalid-word probe: \"" + badWord + "\" -> score " + scoreBeforeBad + " -> " + scoreAfterBad + ", combo " + comboBeforeBad + " -> " + comboAfterBad + " | tray: " + infoAfterBad);
  check("invalid word rejected (score unchanged)", scoreAfterBad === scoreBeforeBad, "\"" + badWord + "\"");
  check("invalid word resets combo", comboAfterBad === 0);

  // Keyboard play: type letters via keyboard, Enter to submit.
  const found3 = await page.evaluate(() => window.__wc.findWord());
  if (found3) {
    const wordsBefore = await page.evaluate(() => window.__wc.wordsFound);
    for (const ch of found3.word.toLowerCase()) {
      await page.keyboard.press(ch);
      await sleep(60);
    }
    await page.keyboard.press("Enter");
    await sleep(600);
    const wordsAfter = await page.evaluate(() => window.__wc.wordsFound);
    check("keyboard word submission works", wordsAfter === wordsBefore + 1, found3.word + ": " + wordsBefore + " -> " + wordsAfter);
  }

  // Force the clock to run out and verify the game-over screen.
  await page.evaluate(() => window.__wc.setTimeLeft(2));
  await sleep(2600);
  check("blitz ends on timer", await page.evaluate(() => window.__wc.state === "over"));
  check("game-over screen visible", await page.evaluate(() => !document.getElementById("screenOver").classList.contains("hidden")));
  await page.screenshot({ path: path.join(SHOTS, "04-gameover.png") });

  // Restart from the game-over screen.
  await page.click("#btnAgain");
  await sleep(400);
  check("restart works", await page.evaluate(() => window.__wc.state === "playing" && window.__wc.score === 0));

  // Pause / resume sanity.
  await page.keyboard.press("p");
  await sleep(200);
  check("pause works", await page.evaluate(() => window.__wc.state === "paused"));
  await page.keyboard.press("p");
  await sleep(200);
  check("resume works", await page.evaluate(() => window.__wc.state === "playing"));

  check("zero page errors", errors.length === 0, errors.join(" | "));
  check("zero failed requests", failedReqs.length === 0, failedReqs.join(" | "));

  await browser.close();
  console.log(failures === 0 ? "ALL CHECKS PASSED" : failures + " CHECK(S) FAILED");
  process.exit(failures === 0 ? 0 : 1);
})().catch((e) => { console.error("TEST CRASH:", e); process.exit(2); });

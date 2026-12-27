const { chromium } = require("playwright-core");
const { pathToFileURL } = require("url");
const assert = require("assert/strict");
(async () => {
  for (const channel of ["chrome", "msedge"]) {
    const browser = await chromium.launch({ channel, headless: true });
    try {
      console.log(channel, browser.version());
      for (const width of [1440, 768, 390, 320]) {
        const mobile = width < 750;
        const page = await browser.newPage({
          viewport: { width, height: mobile ? 844 : 900 },
          isMobile: mobile,
          hasTouch: mobile,
          deviceScaleFactor: 1,
        });
        const errors = [];
        page.on("pageerror", (err) => errors.push(String(err)));
        await page.goto(pathToFileURL("web/index.html").href);
        const click = (sel) =>
          page.locator(sel)[mobile ? "tap" : "click"]({ timeout: 3000 });
        const input = page.locator("#sourceInput"),
          enable = page.locator("#enableBtn");
        const samples = page.locator("[data-sample]");
        assert.equal(await samples.count(), 9);
        for (let i = 0; i < 9; i++) {
          await click(
            '[data-sample="' +
              (await samples.nth(i).getAttribute("data-sample")) +
              '"]',
          );
          assert.equal(await enable.isDisabled(), i % 3 === 0);
          assert.equal(await page.isVisible("#dciWarning"), i >= 6);
          if (i % 3) {
            await click("#enableBtn");
            assert.ok(
              (await page.locator("#actionTableBody").innerText()).includes(
                i % 3 === 1 ? "2618039182697c" : "480377825e6d95",
              ),
            );
          }
          const overflow = await page.evaluate(() =>
            Array.from(
              document.querySelectorAll(
                "html,body,section,div,td,th,button,table",
              ),
            )
              .filter((e) => e.scrollWidth > e.clientWidth + 2)
              .map((e) => [e.tagName, e.id, e.scrollWidth, e.clientWidth]),
          );
          assert.deepEqual(
            overflow,
            [],
            "overflow at " + width + " sample " + i,
          );
        }

        await click("#useOutputBtn");
        assert.match(await page.innerText("#dciWarning"), /4096x2160.*CTA VIC 98.*HDMI VIC 4/);
        assert.ok((await input.inputValue()).includes("480377825e6d95"));
        await click("#clearInputBtn");
        assert.equal(await page.isVisible("#dciWarning"), false);
        assert.equal(await input.inputValue(), "");
        await input.fill("48xx0376825e6d95");
        await page.waitForTimeout(250);
        assert.match(await page.innerText("#statusBox"), /Invalid hex/);
        await input.fill("480376825e6d95");
        await input.press("Control+Enter");
        await click("#enableBtn");
        await page.waitForTimeout(260);
        assert.ok(await page.isEnabled("#copyPayloadBtn"));
        await page.evaluate(() =>
          Object.defineProperty(navigator, "clipboard", {
            value: { writeText: async (t) => (window.copied = t) },
          }),
        );
        await click("#copyPayloadBtn");
        assert.equal(
          await page.evaluate(() => window.copied),
          "480377825e6d95",
        );

        console.log(
          width,
          "output persists; clipboard status:",
          await page.innerText("#statusBox"),
          "errors",
          errors,
        );
        assert.equal(errors.length, 0);
        await page.close();
      }
    } finally {
      await browser.close();
    }
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

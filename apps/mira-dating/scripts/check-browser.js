// Run with playwright-cli while `npm run dev` is running. See docs/design-qa.md.
async (page) => {
  const base = "http://127.0.0.1:3500";
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  const ok = (value, message) => {
    if (!value) throw new Error(message);
  };
  const sees = async (scope, text) => {
    await scope.getByText(text).first().waitFor({ timeout: 4000 });
  };

  for (const [width, height] of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.goto(base);
    await page.waitForTimeout(1500);

    // Hero chat: ask, change the tone, send
    const hero = page.locator(".hero-chat");
    await hero.getByRole("button", { name: "Is it over?" }).click();
    const draft = page.locator(".hc-draft-text");
    await draft.waitFor();
    const before = await draft.innerText();
    await hero.getByRole("slider").focus();
    await page.keyboard.press("ArrowRight");
    ok((await draft.innerText()) !== before, "the tone slider does not change the draft");
    await hero.getByRole("button", { name: "Send to Maya" }).press("Enter");
    await sees(hero, "I like that you just asked");
    if (width < 901) {
      const menu = page.getByRole("button", { name: "Open menu" });
      await menu.click();
      await page.keyboard.press("Escape");
      ok(await menu.evaluate((el) => el === document.activeElement), "Escape does not return focus to the menu button");
    }

    // Chapter 01: drag, then pass
    const deck = page.locator(".deck");
    await deck.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    const box = await page.locator(".deck-card.top").boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + 80);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 140, box.y + 80, { steps: 6 });
    await page.mouse.up();
    await sees(deck, "It’s a match with Noor");
    await deck.getByRole("button", { name: "Next card" }).click();
    await deck.getByRole("button", { name: "Pass" }).click();
    await sees(deck, "Why Mira picked Kirana");
    await page.waitForTimeout(500);
    await deck.getByRole("button", { name: "Pass" }).click();
    await sees(deck, "That’s today’s list");

    // Chapters 02 to 04
    const show = async (selector) => {
      await page.locator(selector).scrollIntoViewIfNeeded();
      await page.waitForTimeout(1200);
    };
    await show(".c2");
    await page.locator(".c2").getByRole("slider").fill("4");
    await sees(page.locator(".c2"), "Yes or no?");
    await show(".c3");
    const plan = page.locator(".c3");
    await plan.getByRole("button", { name: "Active" }).click();
    await plan.getByRole("button", { name: "Treat" }).click();
    await sees(plan, "climbing class");
    await show(".c4");
    await page.locator(".c4").getByRole("button", { name: "Not sure" }).click();
    await sees(page.locator(".c4"), "Spark: slow burn");

    const broken = await page.$$eval('a[href="#"], a[href^="#"], a[href^="/#"]', (links) =>
      links.map((a) => a.getAttribute("href").replace("/", "")).filter((href) => href === "#" || !document.querySelector(href)),
    );
    ok(!broken.length, `dead links: ${broken}`);

    // App demo
    await page.goto(`${base}/app`);
    await page.getByRole("button", { name: "Rewrite" }).click();
    await sees(page, "Draft 2 of 3");
    await page.getByRole("button", { name: "Send to Maya" }).click();
    await sees(page, "Very strong views");
    await page.getByRole("button", { name: "Discover" }).click();
    await page.getByRole("button", { name: "Like Noor" }).click();
    await page.getByRole("dialog").waitFor();
    await page.getByRole("button", { name: "Keep browsing" }).click();
    await sees(page, "Sarah, 27");
  }

  // Layout: overflow, clipped text, small text
  await page.emulateMedia({ reducedMotion: "reduce" });
  const widths = [320, 360, 390, 600, 601, 768, 900, 901, 1024, 1200, 1201, 1440, 1920];
  for (const path of ["/", "/app"]) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(base + path);
      await page.waitForTimeout(150);
      const problem = await page.evaluate(() => {
        if (document.documentElement.scrollWidth > innerWidth) return "horizontal overflow";
        for (const el of document.querySelectorAll("#root *")) {
          if (el.closest("[aria-hidden], .sr-only, svg")) continue;
          if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
          const style = getComputedStyle(el);
          const box = el.getBoundingClientRect();
          if (parseFloat(style.fontSize) < 12) return `small text: ${el.textContent.slice(0, 30)}`;
          if (el.scrollWidth > el.clientWidth + 1 && style.display !== "inline" && !el.classList.contains("truncate")) return `clipped text: ${el.textContent.slice(0, 30)}`;
          if (box.width && (box.right > innerWidth + 1 || box.left < -1) && !el.closest(".chips-row, .matches, .trust, .skip")) return `off screen: ${el.textContent.slice(0, 30)}`;
        }
      });
      ok(!problem, `${width}px ${path}: ${problem}`);
    }
  }
  ok(!errors.length, errors.join("\n"));
  return `PASS: hero chat, four chapters, app demo, links, ${widths.length} widths`;
};

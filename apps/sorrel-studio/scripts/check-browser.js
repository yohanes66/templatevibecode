// Run with playwright-cli while `npm run dev` is running. See docs/design-qa.md.
async (page) => {
  const U = "http://127.0.0.1:3400",
    ok = (c, m) => {
      if (!c) throw Error(m);
    };
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(U);
  await page.waitForTimeout(3200);
  const r = page.locator(".hero-ba input"),
    n = () => page.locator(".revpar strong").innerText();
  ok(
    (await r.inputValue()) === "42",
    "hint returns to 42: " + (await r.inputValue()),
  );
  ok((await n()) === "+22%", await n());
  ok(
    (await page.evaluate(
      () => document.querySelector(".hero").getBoundingClientRect().bottom,
    )) <= 900,
    "hero over fold",
  );
  // mouse drag from the knob
  const b = await page.locator(".hero-ba").boundingBox();
  await page.mouse.move(b.x + b.width * 0.42, b.y + 300);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width * 0.2, b.y + 310, { steps: 8 });
  await page.mouse.move(b.x + 2, b.y + 310, { steps: 8 });
  await page.mouse.up();
  ok(+(await r.inputValue()) <= 1, "drag " + (await r.inputValue()));
  ok((await n()) === "+38%" || (await n()) === "+37%", await n());
  await r.focus();
  await page.keyboard.press("End");
  ok((await n()) === "+0%", "End " + (await n()));
  for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowLeft");
  ok((await r.inputValue()) === "95", "arrow");
  // hidden points uncover on focus
  // Safari skips buttons on Tab by default, so focus the first point directly
  await page.locator(".hero-ba button").first().focus();
  ok(
    (await r.inputValue()) === "20",
    "focus uncovers " + (await r.inputValue()),
  );
  await page.keyboard.press("Enter");
  ok(
    (await page.locator(".mat h2").innerText()) === "Hand-woven shades",
    "mat",
  );
  await page.keyboard.press("Escape");
  ok((await page.locator(".mat-card").count()) === 0, "esc");
  for (const h of ["Navy velvet sofa", "Travertine table"]) {
    await page.getByRole("button", { name: h }).click();
    await page.waitForTimeout(400);
    const m = await page.locator(".mat-card").boundingBox(),
      v = await page.locator(".revpar").boundingBox();
    ok(
      m.x + m.width <= 1440 && (m.x + m.width <= v.x || m.y + m.height <= v.y),
      h + " card overlaps",
    );
  }
  // planner
  const plan = () => page.locator(".pl-r h3").innerText();
  ok((await plan()) === "Full Service", "p1");
  await page.getByRole("radio", { name: "Home" }).check();
  await page.locator(".rng").fill("14");
  ok((await plan()) === "Refresh Sprint", "p2 " + (await plan()));
  ok(
    (await page.locator(".planner legend b").innerText()) === "140 m²",
    "size",
  );
  await page.getByRole("radio", { name: "Not bought yet" }).check();
  ok((await plan()) === "Space Audit", "p3");
  await page.getByRole("link", { name: "Start with this plan" }).click();
  await page.waitForURL(/contact/);
  ok((await page.locator("select").inputValue()) === "Space Audit", "model");
  ok(
    (await page.locator("textarea").inputValue()) ===
      "Home, about 140 m². Not bought yet.",
    "brief " + (await page.locator("textarea").inputValue()),
  );
  // faq exclusive
  await page.goto(U + "/#faq");
  await page.waitForTimeout(500);
  await page.getByText("When do I start paying?").click();
  ok((await page.locator("details[open]").count()) === 1, "faq");
  // index filter
  await page.goto(U + "/projects");
  await page.getByRole("button", { name: /Retail/ }).click();
  ok(
    page.url().includes("sector=Retail") ||
      (await page.waitForURL(/sector=Retail/)) === undefined,
    "url",
  );
  ok(
    (await page.locator(".xg").count()) === 1 &&
      (await page.locator(".pc").count()) === 0,
    "retail",
  );
  await page.goto(U + "/projects?sector=nope");
  ok((await page.locator(".xg").count()) === 5, "bad sector");
  // chain of next links goes through all four projects
  await page.goto(U + "/projects/kaia-house-hotel");
  const seen = [];
  for (let i = 0; i < 4; i++) {
    await page.locator(".next").click();
    await page.waitForTimeout(250);
    seen.push(new URL(page.url()).pathname);
  }
  ok(new Set(seen).size === 4, "next " + seen);
  ok((await page.evaluate(() => scrollY)) < 50, "scroll top");
  // sizes
  const pages = [
    "/",
    "/projects",
    "/projects/kaia-house-hotel",
    "/projects/teduh-dining-room",
    "/journal",
    "/journal/one-strange-chair",
    "/contact",
    "/press",
    "/privacy",
    "/nope",
  ];
  const bad = [];
  for (const w of [
    320, 360, 390, 430, 600, 768, 820, 900, 901, 1024, 1100, 1250, 1280, 1440,
    1920,
  ]) {
    await page.setViewportSize({ width: w, height: w < 800 ? 844 : 900 });
    for (const p of pages) {
      await page.goto(U + p);
      await page.waitForTimeout(80);
      const x = await page.evaluate(() => {
        const o = [];
        const W = innerWidth;
        if (document.documentElement.scrollWidth > W)
          o.push("overflow " + document.documentElement.scrollWidth);
        for (const e of document.querySelectorAll(
          "main *,.top *,.site-footer *",
        )) {
          if (
            e.closest("svg,.sr-only,.ba,[aria-hidden]") &&
            !e.matches(".tagb")
          )
            continue;
          const s = getComputedStyle(e),
            r = e.getBoundingClientRect();
          if (!r.width || s.visibility === "hidden") continue;
          const own = [...e.childNodes].some(
            (n) => n.nodeType === 3 && n.data.trim(),
          );
          if (own && parseFloat(s.fontSize) < 14)
            o.push("small " + s.fontSize + " " + e.textContent.slice(0, 20));
          if (own && (r.right > W + 1 || r.left < -1))
            o.push("off " + e.textContent.slice(0, 24));
          if (
            own &&
            e.scrollWidth > e.clientWidth + 2 &&
            s.display !== "inline" &&
            s.overflow !== "visible"
          )
            o.push("clip " + e.textContent.slice(0, 24));
          if (
            own &&
            e.scrollWidth > e.clientWidth + 2 &&
            /bar|btn/.test(e.className)
          )
            o.push("spill " + e.textContent.slice(0, 24));
          if (
            e.matches("a,button,summary") &&
            (r.height < 24 || r.width < 24) &&
            !e.closest("p")
          )
            o.push(
              "target " +
                Math.round(r.height) +
                " " +
                e.textContent.slice(0, 20),
            );
        }
        return [...new Set(o)];
      });
      if (x.length) bad.push([w, p, x]);
    }
  }
  // mobile menu
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(U);
  await page.getByRole("button", { name: "Open menu" }).click();
  ok(await page.locator(".mobile-nav").isVisible(), "menu");
  await page.keyboard.press("Escape");
  ok((await page.locator(".mobile-nav").count()) === 0, "menu esc");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator(".mobile-nav").getByText("Planner").click();
  await page.waitForTimeout(1200);
  ok(
    Math.abs(
      (await page.evaluate(
        () => document.querySelector("#planner").getBoundingClientRect().top,
      )) - 80,
    ) < 30,
    "hash scroll",
  );
  ok(!bad.length, JSON.stringify(bad));
  ok(!errs.length, errs.join("\n"));
  return "PASS: slider, materials, planner, filters, FAQ, menu, 10 pages at 15 widths";
};

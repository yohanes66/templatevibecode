// Run with playwright-cli while `npm run dev` is running. See docs/design-qa.md.
async (page) => {
  const base = "http://127.0.0.1:3200";
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  const ok = (value, message) => {
    if (!value) throw new Error(message);
  };
  const open = async (path) => {
    await page.goto(base + path);
    await page.locator("main h1").first().waitFor();
  };
  const shade = () => page.locator(".finder").getAttribute("data-shade");

  // Shade finder
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  ok((await shade()) === "Rosewood", "finder does not start on Rosewood");
  const picks = [["Fair", "Petal"], ["Light", "Bare"], ["Medium", "Coral"], ["Tan", "Rosewood"], ["Deep", "Fig"], ["Rich", "Fig"]];
  for (const [tone, match] of picks) {
    await page.locator(".tones label", { hasText: tone }).click();
    ok((await shade()) === match, `${tone} should suggest ${match}`);
    ok((await page.locator(".finder-tag").textContent()).startsWith("Our pick"), `${tone} has no recommendation text`);
  }
  await page.getByRole("radio", { name: "Rich" }).focus();
  await page.keyboard.press("ArrowLeft");
  ok(await page.getByRole("radio", { name: "Deep" }).isChecked(), "arrow keys do not change the skin tone");
  await page.locator(".shade-stage").focus();
  await page.keyboard.press("ArrowRight");
  ok((await shade()) === "Coral", "arrow keys do not move the carousel");
  await page.getByRole("button", { name: "Back to Fig" }).click();
  await page.getByRole("button", { name: "Petal on skin" }).click();
  ok((await shade()) === "Petal", "a swatch on the arm does not select its shade");
  for (let i = 0; i < 12; i++) await page.getByRole("button", { name: "Next shade" }).click();
  await page.waitForTimeout(900);
  const gap = await page.evaluate(() => {
    const stage = document.querySelector(".shade-stage").getBoundingClientRect();
    const tube = document.querySelector('.shade-product[data-active="true"]').getBoundingClientRect();
    return Math.abs(stage.left + stage.width / 2 - tube.left - tube.width / 2);
  });
  ok(gap < 1.5, "the active tube is not centred after fast clicks");
  await page.locator(".layers label", { hasText: "Built" }).click();
  await page.locator(".tones label", { hasText: "Rich" }).click();
  await page.reload();
  ok((await shade()) === "Fig" && (await page.getByRole("radio", { name: "Rich" }).isChecked()), "the finder result is not saved");

  // Product page reuses the result, shades change the URL
  await open("/products/cloud-tint");
  ok(await page.getByText("This is your shade from the shade finder").isVisible(), "product page ignores the saved shade");
  await page.locator(".product-shade").getByRole("button", { name: "Coral" }).click();
  await page.waitForURL("**/products/cloud-tint-coral");

  // Bag: button becomes a stepper, focus stays, toast opens the bag
  // Keyboard, because Safari does not focus a button on click
  await page.locator(".product-info .add-bar button").press("Enter");
  ok((await page.locator(".product-info .add-count").textContent()).includes("1 in bag"), "no stepper after adding");
  ok((await page.evaluate(() => document.activeElement.getAttribute("aria-label"))).startsWith("Add one more"), "focus is lost after adding");
  await page.getByRole("button", { name: "View bag" }).click();
  ok(await page.locator(".bag-dialog").getByText("Cloud Tint in Coral").isVisible(), "the bag is missing the product");
  await page.keyboard.press("Escape");
  await page.locator(".bag-dialog").waitFor({ state: "hidden" });
  await page.locator(".product-info").getByRole("button", { name: /^Remove one/ }).press("Enter");
  ok((await page.evaluate(() => document.activeElement.getAttribute("aria-label"))).startsWith("Add Cloud Tint"), "focus is lost after removing");

  // Filters live in the URL
  await open("/shop");
  const total = await page.locator(".beauty-card").count();
  await page.locator(".filters a", { hasText: "Skin" }).click();
  await page.waitForURL("**/shop?category=skin");
  const skin = await page.locator(".beauty-card").count();
  ok(skin > 0 && skin < total, "the skin filter does nothing");
  await page.goBack();
  ok((await page.locator(".beauty-card").count()) === total, "Back does not clear the filter");
  await open("/shop?category=nope");
  ok((await page.locator(".beauty-card").count()) === total, "an unknown category breaks the shop");

  // Every internal link works
  const seen = new Set(["/"]);
  for (const path of seen) {
    await open(path);
    ok(!(await page.getByText("This page could not be found").count()), `${path} is a 404`);
    const links = await page.evaluate(() =>
      [...document.querySelectorAll("a[href]")].map((a) => {
        const url = new URL(a.href);
        return url.origin === location.origin ? url.pathname + url.search : "external";
      }),
    );
    for (const link of links) if (link !== "external") seen.add(link);
  }
  for (const id of ["shop", "shades", "skin", "body", "sets", "rewards"]) {
    await open("/");
    ok(await page.locator(`#${id}`).count(), `#${id} is missing`);
  }

  // Layout: overflow, clipped text, small text, small targets
  await page.emulateMedia({ reducedMotion: "reduce" });
  const widths = [320, 360, 390, 430, 600, 640, 768, 834, 1000, 1024, 1200, 1280, 1440, 1920];
  const paths = ["/", "/shop", "/products/cloud-tint", "/products/five-minute-morning", "/journal", "/journal/mist-before-cream", "/info/faq", "/info/ingredients"];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      await open(path);
      const problem = await page.evaluate(() => {
        if (document.documentElement.scrollWidth > innerWidth) return "horizontal overflow";
        for (const el of document.querySelectorAll("main *, footer *, header *")) {
          const style = getComputedStyle(el);
          if (!el.offsetWidth || el.closest(".sr-only, .shade-stage, [aria-hidden='true']")) continue;
          const text = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (text && parseFloat(style.fontSize) < 13) return `small text: ${el.textContent.slice(0, 30)}`;
          if (text && el.scrollWidth > el.clientWidth + 1 && style.display !== "inline") return `clipped text: ${el.textContent.slice(0, 30)}`;
          if (el.matches("button, summary") || (el.matches("a") && style.display !== "inline")) {
            const box = el.getBoundingClientRect();
            if (box.height < 23.5 || box.width < 23.5) return `small target: ${el.textContent.slice(0, 30)} ${Math.round(box.width)}×${Math.round(box.height)}`;
          }
        }
      });
      ok(!problem, `${width}px ${path}: ${problem}`);
    }
  }
  ok(!errors.length, errors.join("\n"));
  return `PASS: finder, bag, filters, ${seen.size} pages, ${widths.length} widths`;
};

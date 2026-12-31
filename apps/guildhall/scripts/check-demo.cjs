const { chromium, webkit } = require(
  process.env.PLAYWRIGHT_MODULE || "playwright",
);
const assert = require("node:assert/strict");
require("node:fs").mkdirSync("output", { recursive: true });
(async () => {
  const engine = process.env.ENGINE || "chromium";
  const browser = await (engine === "webkit" ? webkit : chromium).launch(
    engine === "webkit"
      ? { headless: true }
      : {
          headless: true,
          ...(process.env.CHROMIUM_BINARY
            ? { executablePath: process.env.CHROMIUM_BINARY }
            : {}),
          args: [
            "--no-sandbox",
            "--disable-dev-shm-usage",
            "--use-gl=angle",
            "--use-angle=swiftshader",
            "--enable-unsafe-swiftshader",
          ],
        },
  );
  const pages = ["camp", "loadout", "skills", "quests", "party"];
  for (const w of [1440, 1024, 768, 390, 320]) {
    const p = await browser.newPage({
      viewport: { width: w, height: w <= 390 ? 844 : 960 },
      hasTouch: w <= 768,
      isMobile: w <= 390,
      deviceScaleFactor: 1,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    await p.goto(process.env.PREVIEW_URL || "http://127.0.0.1:3800/");
    await p.evaluate(() => document.fonts.ready);
    for (const name of pages) {
      await p.evaluate((n) => (location.hash = n), name);
      await p.waitForFunction(
        (n) => document.querySelector("main")?.classList.contains(n),
        name,
      );
      await p.waitForTimeout(550);
      const data = await p.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
        broken: [...document.images]
          .filter((i) => i.complete && !i.naturalWidth)
          .map((i) => i.src),
      }));
      assert.ok(
        data.width <= data.client + 1,
        w + " " + name + " overflow " + JSON.stringify(data),
      );
      assert.equal(data.broken.length, 0);
      if (name === "loadout") {
        const centerDelta = await p.locator(".doll-image").evaluate((e) => {
          const r = e.getBoundingClientRect(),
            stage = e.parentElement.getBoundingClientRect();
          return Math.abs(
            r.left + r.width / 2 - (stage.left + stage.width / 2),
          );
        });
        assert.ok(
          centerDelta < 2,
          "Character stage image must be centered at " + w,
        );
      }
      if (w === 1440 || w === 390)
        await p.screenshot({
          path: "output/" + engine + "-" + name + "-" + w + ".png",
          fullPage: true,
        });
    }
    // interaction paths
    await p.evaluate(() => (location.hash = "loadout"));
    await p.waitForFunction(() => document.querySelector("main.loadout"));
    await p
      .getByRole("button", { name: "Watchlight", exact: false })
      .first()
      .click();
    assert.match(
      await p.locator(".inventory-comparison").innerText(),
      /\+12 power/i,
    );
    assert.match(
      await p.locator(".inventory-comparison").innerText(),
      /-18 guard/i,
    );
    if (w >= 1024 && engine === "chromium") {
      await p
        .locator(".inventory-item")
        .filter({ hasText: "Mossweave mantle" })
        .dragTo(p.getByRole("button", { name: "Cloak, empty" }));
      assert.ok(
        await p
          .getByRole("button", { name: "Cloak: Mossweave mantle" })
          .isVisible(),
      );
      await p.getByRole("button", { name: "Unequip", exact: true }).click();
    }
    if (w <= 768) {
      await p
        .getByRole("button", { name: "Mossweave mantle", exact: false })
        .first()
        .tap();
    } else {
      await p
        .getByRole("button", { name: "Mossweave mantle", exact: false })
        .first()
        .click();
    }
    await p
      .getByRole("button", { name: "Equip Mossweave mantle", exact: true })
      .click();
    assert.ok(
      await p
        .getByRole("button", { name: "Cloak: Mossweave mantle" })
        .isVisible(),
    );
    await p.getByRole("button", { name: "Unequip", exact: true }).click();
    assert.ok(
      await p.getByRole("button", { name: "Cloak, empty" }).isVisible(),
    );
    await p
      .getByRole("button", { name: "Verdant signet", exact: false })
      .first()
      .click();
    await p
      .getByRole("button", { name: "Equip Verdant signet", exact: true })
      .click();
    assert.ok(
      await p.getByRole("button", { name: "Ring: Verdant signet" }).isVisible(),
    );
    await p.getByRole("textbox", { name: "Find an item" }).fill("Moonshard");
    assert.equal(await p.locator(".inventory-item").count(), 1);
    await p.evaluate(() => (location.hash = "skills"));
    await p.waitForFunction(() => document.querySelector("main.skills"));
    await p.getByRole("button", { name: "Blade mastery, available" }).click();
    await p.getByRole("button", { name: "Unlock skill" }).click();
    assert.ok(
      await p
        .getByRole("button", { name: "Blade mastery, unlocked" })
        .isVisible(),
    );
    await p.evaluate(() => (location.hash = "quests"));
    await p.waitForFunction(() => document.querySelector("main.quests"));
    const approaches = p.locator(".approach-options button");
    assert.equal(await approaches.count(), 3);
    const costs = await approaches.locator("b").allTextContents();
    assert.ok(
      new Set(costs).size > 1,
      "Tactics should differ in expected HP cost",
    );
    await approaches.first().click();
    await p.getByRole("button", { name: /^Depart/ }).click();
    await p.waitForFunction(() =>
      document.querySelector(".field-order .route-steps .done:nth-child(2)"),
    );
    await approaches.nth(1).click();
    await p.getByRole("button", { name: /^Depart/ }).click();
    await p.waitForFunction(() =>
      document.querySelector(".field-order .route-steps .done:nth-child(3)"),
    );
    await p.getByRole("button", { name: "Claim 260 gold" }).click();
    assert.ok(await p.locator(".claimed-stamp").isVisible());
    assert.ok((await p.locator(".currency").innerText()).includes("1,500"));
    await p
      .getByRole("button", { name: "Whispers in Blackpine", exact: true })
      .click();
    await p.getByRole("button", { name: "Track quest", exact: true }).click();
    await p.evaluate(() => (location.hash = "party"));
    await p.waitForFunction(() => document.querySelector("main.party"));
    await p.getByRole("button", { name: "Invite to party" }).click();
    assert.equal(
      await p.getByRole("button", { name: "Remove from party" }).count(),
      3,
    );
    await p.getByRole("button", { name: "Remove from party" }).last().click();
    assert.equal(
      await p.getByRole("button", { name: "Invite to party" }).count(),
      1,
    );
    await p.reload();
    await p.waitForFunction(() => document.querySelector("main.party"));
    assert.equal(
      await p.getByRole("button", { name: "Invite to party" }).count(),
      1,
    );
    await p.evaluate(() => (location.hash = "camp"));
    await p.waitForFunction(() => document.querySelector("main.camp"));
    assert.ok(
      await p
        .getByRole("heading", { name: "Whispers in Blackpine" })
        .isVisible(),
    );
    let hpBefore = await p.evaluate(
      () => JSON.parse(localStorage.getItem("guildhall:v1")).health,
    );
    await p.getByRole("button", { name: "Heal", exact: false }).click();
    await p.waitForFunction(
      (hp) => JSON.parse(localStorage.getItem("guildhall:v1")).health > hp,
      hpBefore,
    );
    assert.deepEqual(errors, []);
    console.log(
      "PASS",
      engine,
      w,
      "all views + equip/unequip, filter, skill unlock, claim, track, party, persistence, heal",
    );
    await p.close();
  }
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

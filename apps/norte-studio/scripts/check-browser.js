async (page) => {
  const base = __BASE__;
  const check = (ok, message) => { if (!ok) throw new Error(message); };
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const scrollTo = async (selector, offset = 0) => { await page.evaluate(([s, o]) => window.scrollTo({ top: document.querySelector(s).getBoundingClientRect().top + scrollY + o, behavior: 'instant' }), [selector, offset]); await page.waitForTimeout(250); };
  const counter = () => page.locator('.bar-progress').innerText();
  const path = () => page.evaluate(() => location.pathname);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base);
  await page.evaluate(() => document.fonts.ready);

  // Hero fits one screen, wordmark becomes the logo, chapters follow the scroll
  check(await page.evaluate(() => document.querySelector('.statement').getBoundingClientRect().bottom < innerHeight / 2), 'The statement is not in the first screen');
  check((await counter()).startsWith('00 / 05'), 'Progress does not start at zero');
  for (let i = 1; i <= 5; i++) { await scrollTo(`#chapter-${i}`); check((await counter()).startsWith(`0${i} / 05`), `Chapter ${i} is not tracked`); }
  check(await page.locator('.bar').getAttribute('data-dock') === 'docked', 'The wordmark did not dock');

  // Service gallery
  await scrollTo('.services', -100);
  await page.locator('.service-row').nth(2).click();
  await page.waitForTimeout(600);
  const gallery = page.locator('.service[data-open]');
  check(await gallery.count() === 1, 'The service did not open');
  await gallery.getByRole('button', { name: 'Next photo' }).click();
  await page.waitForTimeout(700);
  check((await gallery.locator('.gallery-bar span').innerText()) === '02 / 05', 'The gallery counter did not move');

  // Grid and list, then photo to page, then next case
  await page.getByRole('button', { name: 'list' }).click();
  await page.waitForTimeout(900);
  check(await page.locator('.case-row').count() === 6, 'List view is missing cases');
  await page.locator('.case-row').first().click();
  await page.waitForTimeout(1000);
  check(await path() === '/work/aurora' && await page.evaluate(() => scrollY) === 0, 'The case did not open at the top');
  check(await page.locator('.case-section').count() === 3, 'The Aurora case is incomplete');
  await page.locator('.next-case').click();
  await page.waitForTimeout(1000);
  check(await path() === '/work/lune', 'Next case did not open');

  // Menu and dialog, focus returns to the opener
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(100);
  check(await page.evaluate(() => document.activeElement.textContent) === '[ Menu ]', 'Focus did not return to the menu button');

  // No horizontal overflow, with reduced motion
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of ['/', '/work', '/work/aurora', '/work/sela', '/work/unknown']) for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base + route);
    await page.locator('h1').waitFor();
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} overflows at ${width}px`);
  }
  check(errors.length === 0, errors.join('\n'));
  return 'PASS';
}

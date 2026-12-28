import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import {
  articles, conditions, formatCount, hotspots, inquiryUrl, kaia, logos, models,
  numbers, projects, recommend, sectors, sizeFrom, spaces, team,
} from "../src/content.ts";

const root = new URL("../public/", import.meta.url);

// Every image in content exists, and every image on disk is used
const used = new Set([
  ...projects.flatMap((p) => [p.image, p.before]),
  ...articles.map((a) => a.image),
  ...team.map((p) => p.image),
  ...logos.map(([file]) => file),
  ...kaia.photos.map(([file]) => file),
  ...kaia.materials.map(([file]) => `material-${file}`),
  ...hotspots.map((h) => `material-${h.swatch}`),
  "kaia-rooftop",
  "4770d",
]);
const onDisk = readdirSync(new URL("images/", root)).map((f) => f.replace(".webp", ""));
for (const name of used) assert.ok(onDisk.includes(name), `Missing image: ${name}`);
for (const name of onDisk) assert.ok(used.has(name.replace(/-s$/, "")), `Unused image: ${name}`);
const ui = readFileSync(new URL("../src/ui.tsx", import.meta.url), "utf8");
for (const name of onDisk.filter((n) => n.endsWith("-s")))
  assert.ok(ui.includes(`"${name.slice(0, -2)}"`), `${name} is not in the srcset list`);

const pdf = new URL("sorrel-company-profile.pdf", root);
assert.equal(readFileSync(pdf).subarray(0, 5).toString(), "%PDF-");
assert.ok(statSync(pdf).size < 2e6, "Company profile is over 2 MB");

for (const list of [projects, articles]) {
  assert.equal(new Set(list.map((p) => p.slug)).size, list.length, "Duplicate routes");
  assert.ok(list.every((p) => /^[a-z0-9-]+$/.test(p.slug)), "Invalid route slug");
}

// Numbers on the homepage agree with the project index
const count = (names) => sectors.filter((s) => names.includes(s.short)).reduce((sum, s) => sum + s.count, 0);
assert.equal(numbers[1][0], String(count(sectors.map((s) => s.short))));
assert.equal(numbers[2][0], String(count(["Hotels", "Restaurants", "Workplaces"])));
for (const p of projects) {
  const sector = sectors.find((s) => s.name === p.sector);
  assert.ok(sector?.rows.some(([name]) => name === p.name), `${p.name} is not in the index`);
}
for (const s of sectors) assert.ok(s.rows.length <= s.count);

// Planner: every answer gives a package, and the main cases give the right one
assert.equal(sizeFrom(0), 40);
assert.equal(sizeFrom(69), 2400);
assert.equal(sizeFrom(100), 5000);
for (const space of spaces)
  for (const condition of conditions)
    for (let position = 0; position <= 100; position++) {
      const plan = recommend(space, sizeFrom(position), condition);
      assert.equal(plan.name, models[plan.index].name);
      assert.ok(plan.why);
    }
assert.equal(recommend("Hotel", 2400, "Open, but tired").name, "Full Service");
assert.equal(recommend("Home", 140, "Open, but tired").name, "Refresh Sprint");
assert.equal(recommend("Shop", 100, "Not bought yet").name, "Space Audit");
assert.equal(recommend("Workplace", 1200, "Designed, needs building").name, "Design & Build");

const url = new URL(inquiryUrl(" Alex & Mei ", "alex+studio@example.com", "Design & Build", "Budget? €50k\nA&B #1"));
assert.equal(url.protocol, "mailto:");
assert.equal(url.pathname, "hello@sorrel.studio");
assert.equal(url.searchParams.get("subject"), "Project inquiry: Design & Build");
assert.equal(
  url.searchParams.get("body"),
  "Name: Alex & Mei\nEmail: alex+studio@example.com\nProject type: Design & Build\n\nBudget? €50k\nA&B #1",
);

assert.equal(formatCount("+38%", 0.5), "+19%");
assert.equal(formatCount("4.9", 0.5), "2.5");
assert.equal(formatCount("14 wks", 1), "14 wks");
assert.equal(formatCount("+27%", -1), "+0%");
console.log(`PASS: ${onDisk.length} images, PDF, routes, project counts, planner, email and count-up.`);

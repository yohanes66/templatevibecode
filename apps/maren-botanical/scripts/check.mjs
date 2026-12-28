import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import {
  catalog,
  products,
  readCart,
  readMatch,
  reviews,
  shades,
  shadeSlug,
  stories,
  tones,
} from "../src/content.ts";

const root = new URL("../", import.meta.url);
const known = new Set([...products, ...catalog].map((p) => p.slug));

// Bag: bad JSON, retired products and impossible quantities are dropped.
for (const bad of ["{broken", "null", "[]", '{"root-serum":2}'])
  assert.deepEqual(readCart(bad), {});
assert.deepEqual(
  readCart('{"barrier-mist":99,"cloud-tint-fig":1,"body-silk-oil":100,"hand-cream-duo":1.5,"the-glow-duo":"2"}'),
  { "barrier-mist": 99, "cloud-tint-fig": 1 },
);

// Shade finder: only a complete, valid result is restored.
assert.deepEqual(readMatch('{"tone":5,"shade":3,"built":true}'), {
  tone: 5,
  shade: 3,
  built: true,
});
for (const bad of [null, "x", "null", "7", '{"tone":9,"shade":3,"built":true}', '{"tone":1,"shade":1}'])
  assert.equal(readMatch(bad), null);
const names = shades.map((shade) => shade.name);
for (const tone of tones) {
  assert.ok(names.includes(tone.match) && names.includes(tone.also), tone.name);
  assert.notEqual(tone.match, tone.also);
}

// Catalog: unique slugs, valid links, and sets that are cheaper than their parts.
assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
assert.ok(shades.every((shade) => known.has(shadeSlug(shade))));
for (const product of catalog) {
  for (const slug of [...product.pairs, ...(product.includes ?? [])])
    assert.ok(known.has(slug), `${product.slug} links to ${slug}`);
  assert.ok(product.gallery.length >= 2, `${product.slug} needs more photos`);
  if (product.includes) {
    const parts = product.includes.reduce(
      (sum, slug) => sum + catalog.find((p) => p.slug === slug).price,
      0,
    );
    assert.ok(product.price < parts, `${product.slug} costs more than its parts`);
  } else {
    assert.ok(
      reviews.some((review) => review.product === product.slug),
      `${product.slug} has no review`,
    );
  }
}

// Images: every photo has a large and a small file, and nothing is left unused.
const used = new Set(["hero-kit.webp", "hero-kit-s.webp"]);
for (const item of [...products, ...catalog, ...stories]) {
  for (const { image } of [item, ...(item.gallery ?? [])]) {
    used.add(`${image}.webp`);
    if (!image.startsWith("tint-")) used.add(`${image}-s.webp`);
  }
}
for (let i = 1; i <= tones.length; i++) used.add(`arm-${i}.webp`);
for (const name of names) used.add(`smear-${name.toLowerCase()}.webp`);
for (const file of used)
  assert.ok(existsSync(new URL(`public/images/${file}`, root)), `Missing ${file}`);
const source = ["App", "Beauty"]
  .map((name) => readFileSync(new URL(`src/${name}.tsx`, root), "utf8"))
  .join("");
for (const file of readdirSync(new URL("public/images", root)))
  assert.ok(
    used.has(file) || source.includes(`"${file.replace(/(-s)?\.webp$/, "")}"`),
    `Unused image: ${file}`,
  );

console.log("PASS: bag, shade finder, catalog and images.");

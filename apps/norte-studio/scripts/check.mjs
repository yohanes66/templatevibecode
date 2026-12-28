import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { services, cases, programs } from '../src/content.ts';

// Content and photos
const images = new URL('../public/images/', import.meta.url);
const used = new Set(['prologue.webp', 'backstage.webp', 'emblem-88.svg',
  ...services.flatMap(service => [service.photo, ...service.images]),
  ...cases.flatMap(item => [item.image, ...(item.gallery ?? []).map(photo => photo.image), ...(item.sections ?? []).map(section => section.image)]),
  ...programs.map(item => item.image)]);
assert.deepEqual([...used].sort(), readdirSync(images).filter(name => !name.startsWith('.')).sort(), 'public/images must match the photos in use');
for (const name of used) assert.ok(statSync(new URL(name, images)).size < 200_000, `${name} is over 200 KB`);
assert.equal(new Set(cases.map(item => item.slug)).size, cases.length);
for (const item of cases) assert.ok(item.sections || item.gallery, `${item.name} needs sections or a gallery`);

// Browser
const base = 'http://127.0.0.1:3301';
const vite = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '3301', '--strictPort'], { cwd: fileURLToPath(new URL('..', import.meta.url)), stdio: 'ignore' });
const cli = (...args) => execFileSync('npx', ['--yes', '--package', '@playwright/cli', 'playwright-cli', '-s=norte-check', ...args], { encoding: 'utf8', timeout: 180000, maxBuffer: 4 * 1024 * 1024 });
try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(base)).ok) break; } catch {}
    assert.ok(i < 50 && vite.exitCode === null, 'QA server did not start on port 3301');
    await new Promise(done => setTimeout(done, 200));
  }
  cli('open', base);
  const script = readFileSync(new URL('./check-browser.js', import.meta.url), 'utf8').replace('__BASE__', JSON.stringify(base));
  let result;
  try { result = cli('run-code', script); }
  catch (error) { throw new Error(error.stdout || error.message); }
  assert.match(result, /"PASS"/, `Browser check did not pass:\n${result}`);
  console.log('PASS');
} finally {
  try { cli('close'); } catch {}
  vite.kill();
}

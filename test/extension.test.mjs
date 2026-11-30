import { chromium } from 'playwright';
import http from 'node:http';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import assert from 'node:assert/strict';

const extPath = path.resolve('src');

// The server holds the page open so the overlay is still visible when we check it.
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/html' });
  res.write('<!doctype html><html><head><title>t</title></head><body>' + ' '.repeat(2048));
  setTimeout(() => res.end('<p>done</p></body></html>'), 1500);
}).listen(0);
const url = `http://127.0.0.1:${server.address().port}/`;

async function overlayColor(colorScheme) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tf-'));
  const ctx = await chromium.launchPersistentContext(dir, {
    channel: 'chromium',
    colorScheme,
    args: [`--disable-extensions-except=${extPath}`, `--load-extension=${extPath}`],
  });
  const page = ctx.pages()[0] ?? await ctx.newPage();
  await page.goto(url, { waitUntil: 'commit' });
  const el = await page.waitForSelector('#theme-flash-overlay', { state: 'attached', timeout: 1000 });
  const color = await el.evaluate((n) => getComputedStyle(n).backgroundColor);
  await page.waitForLoadState('load');
  await page.waitForTimeout(500);
  const gone = await page.$('#theme-flash-overlay');
  await ctx.close();
  return { color, removed: gone === null };
}

try {
  const dark = await overlayColor('dark');
  const light = await overlayColor('light');
  console.log({ dark, light });
  assert.equal(dark.color, 'rgb(30, 30, 30)');
  assert.equal(light.color, 'rgb(245, 245, 245)');
  assert.ok(dark.removed && light.removed, 'overlay should be removed after load');
  console.log('PASS');
} finally {
  server.close();
}

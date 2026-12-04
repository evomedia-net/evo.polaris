// evomedia.net evo.polaris — https://github.com/evomedia-net/evo.polaris
// Created by Kelly Michels · dev@evomedia.net
// Licensed under the MIT License. See LICENSE.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { mountSupportLink, SUPPORT_URL } from '../site/src/evomedia-chrome.js';

// ONE QUIET "SUPPORT THIS PROJECT" LINK, ON polaris.evomedia.net ONLY.
//
// Kelly, 2026-12-04: the same single link evo.ablecamera carries, to
// evomedia.net/support.html. The store apps carry this page and serve it from
// localhost; outside the US a store can reject a for-profit app for a tip link
// that skips its own payments, so the link must never reach them. Nor a fork.

const read = (p) => readFileSync(fileURLToPath(new URL(p, import.meta.url)), 'utf8');

function fakeDoc() {
  const line = { parts: [], append(...xs) { this.parts.push(...xs); } };
  const made = [];
  return {
    line, made,
    getElementById: (id) => made.find((a) => a.id === id) || null,
    querySelector: (sel) => (sel === 'footer.foot p' ? line : null),
    createElement: (tag) => { const a = { tag }; made.push(a); return a; },
  };
}

test('on polaris.evomedia.net the footer gets one support link, opening outside the app', () => {
  const doc = fakeDoc();
  assert.equal(mountSupportLink('polaris.evomedia.net', doc), true);
  const a = doc.line.parts.find((p) => typeof p === 'object');
  assert.equal(a.href, SUPPORT_URL);
  assert.equal(SUPPORT_URL, 'https://evomedia.net/support.html');
  assert.equal(a.textContent, 'Support this project');
  assert.equal(a.target, '_blank');
  assert.equal(a.rel, 'noopener');
  // Never twice, however often boot runs.
  mountSupportLink('polaris.evomedia.net', doc);
  assert.equal(doc.line.parts.filter((p) => typeof p === 'object').length, 1);
});

test('the store apps (localhost) and forks get no support link', () => {
  for (const host of ['localhost', '127.0.0.1', 'polaris.example.org', 'evomedia.net.example.com']) {
    const doc = fakeDoc();
    assert.equal(mountSupportLink(host, doc), false, host);
    assert.equal(doc.line.parts.length, 0, host);
  }
});

test('index.html carries no support link of its own, so the bundled page never shows one', () => {
  assert.doesNotMatch(read('../site/index.html'), /support\.html/);
});

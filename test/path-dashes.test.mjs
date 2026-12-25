// evomedia.net evo.polaris — https://github.com/evomedia-net/evo.polaris
// Created by Kelly Michels · dev@evomedia.net
// Licensed under the MIT License. See LICENSE.

import test from 'node:test';
import assert from 'node:assert/strict';
import { drawTrack, dashUnit } from '../site/src/skydraw.js';
import {
  basisFromAim, altAzToVector, screenToVector, focalLength,
} from '../site/src/skyview.js';
import { orbitLookAngles } from '../site/src/iss.js';

// A PATH IS DASHED AT EVERY ZOOM, ON EVERY SCREEN (#207).
//
// "iss line is no longer dashed" -- "its ok on phone, not pc". The path was
// stroked one two-degree segment at a time, and a dash pattern starts again
// at every stroke; on a desktop canvas, or zoomed out, a segment came out
// shorter than one dash, so every segment was all dash and no gap. A run of
// the path on one side of the horizon is one stroke now, so the pattern flows
// along it whatever the segment length.

function stub() {
  const calls = { stroke: 0, moveTo: 0 };
  return {
    calls,
    globalAlpha: 1, strokeStyle: '', lineWidth: 0, lineJoin: '', lineCap: '', font: '', fillStyle: '',
    textAlign: '', textBaseline: '',
    save() {}, restore() {}, beginPath() {}, closePath() {}, fill() {}, fillText() {}, strokeText() {},
    measureText(t) { return { width: String(t).length * 6 }; },
    setLineDash() {},
    moveTo() { calls.moveTo += 1; }, lineTo() {}, stroke() { calls.stroke += 1; },
  };
}

const W = 1600, H = 900;
const basis = basisFromAim(0, 30);
// The sky view's own projection: half the width over tan(half the field).
const focal = (W / 2) / Math.tan((65 / 2) * Math.PI / 180);

/** A path along the horizon-ish band, `n` samples 2 degrees apart, with `up` per sample. */
function track(n, upAt = () => true) {
  return {
    label: 'ISS', colour: '#7fd4ff', dash: [20, 10], width: 1.5,
    points: Array.from({ length: n }, (_, i) => ({ v: altAzToVector(20, -20 + i * 2), up: upAt(i) })),
  };
}

test('a path wholly above the horizon is one stroke, not one per segment', () => {
  const ctx = stub();
  drawTrack(ctx, track(21), basis, focal, W / 2, H / 2, W, H, false);
  assert.equal(ctx.calls.stroke, 1, `${ctx.calls.stroke} strokes: the dash pattern restarts at each`);
  assert.ok(ctx.calls.moveTo > 5, `and it is dashed: ${ctx.calls.moveTo} pieces`);
});

test('crossing the horizon starts a second run, and only that', () => {
  const ctx = stub();
  drawTrack(ctx, track(21, (i) => i < 10), basis, focal, W / 2, H / 2, W, H, false);
  assert.equal(ctx.calls.stroke, 2, 'one run above, one below');
});

// THE DASHES STAY PUT. "the dashed lines ... look like they are in motion a
// lot when you scroll around. In some cases, if I don't even move the screen,
// the dashed line just looks like it's following its own path". The canvas's
// dash pattern counted pixels from the first sample in front of the viewer,
// which moves with every change of aim. Each dash is a fixed stretch of sky now.

/** Where every dash starts, as a direction in the world, for one view. */
function dashStarts(points, az, alt, fov = 20) {
  const b = basisFromAim(az, alt), f = focalLength(W, fov);
  const starts = [];
  const ctx = { ...stub(), moveTo(x, y) {
    // Not the ones cut by the edge of the view: those start at the edge.
    if (x > 5 && x < W - 5 && y > 5 && y < H - 5) starts.push(screenToVector(x - W / 2, y - H / 2, b, f));
  } };
  drawTrack(ctx, { points, colour: '#fff', dash: [20, 10] }, b, f, W / 2, H / 2, W, H, false);
  return starts;
}
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const nearest = (v, list) => Math.min(...list.map((u) => apart(u, v)));

/** Half the sky round, so its ends are behind the viewer and drop in and out. */
const longPath = Array.from({ length: 91 }, (_, i) => (
  { v: altAzToVector(30 + Math.sin(i / 9), -135 + i * 3), up: true }));

test('turning the view does not move the dashes along their path', () => {
  const before = dashStarts(longPath, 0, 30);
  assert.ok(before.length > 8, `only ${before.length} dashes on screen`);
  for (const [az, alt] of [[0.3, 30], [2, 31], [-3, 28]]) {
    const after = dashStarts(longPath, az, alt);
    const shared = before.filter((v) => nearest(v, after) < 1e-9).length;
    assert.ok(shared >= before.length * 0.6,
      `${shared} of ${before.length} dashes are where they were at ${az}, ${alt}`);
    // And none is somewhere in between: all sit on the same places.
    const step = 30 * dashUnit(W / 720, focalLength(W, 20));
    for (const v of after) {
      const d = nearest(v, before);
      assert.ok(d < 1e-9 || d > step * 0.9, `a dash slid by ${d}`);
    }
  }
});

test('zooming halves or doubles the dashes, never slides them', () => {
  const wide = dashStarts(longPath, 0, 30, 40), tight = dashStarts(longPath, 0, 30, 10);
  assert.ok(tight.length > 4);
  for (let fov = 10; fov <= 45; fov += 1) {
    const f = focalLength(W, fov);
    const px = dashUnit(W / 720, f) * f / (W / 720);
    assert.ok(px > 0.95 && px < 2.1, `at ${fov} degrees a dash is ${px} times its size`);
  }
  const inView = wide.filter((v) => apart(v, altAzToVector(30, 0)) < 0.07);
  assert.ok(inView.length && inView.every((v) => nearest(v, tight) < 1e-9),
    'every wide dash starts where a tight one does');
});

test("the ISS path's dashes hold still as the Earth turns under the orbit", () => {
  const start = Date.parse('2026-12-22T08:00:00Z');
  const observer = { lat: 30, lon: -95, heightKm: 0 };
  // A 51.6 degree orbit, sampled as the tracker gives it: over the ground.
  const samples = Array.from({ length: 10 }, (_, i) => {
    const s = (i - 5) * 557, a = 0.4 + s * 2 * Math.PI / 5574, inc = 51.6 * Math.PI / 180;
    const lon = Math.atan2(Math.sin(a) * Math.cos(inc), Math.cos(a)) * 180 / Math.PI;
    return { lat: Math.asin(Math.sin(a) * Math.sin(inc)) * 180 / Math.PI,
      lon: ((lon - 120 - s / 240 + 540) % 360) - 180, heightKm: 420, at: new Date(start + s * 1000) };
  });
  const at = (seconds) => orbitLookAngles(samples, observer, new Date(start + seconds * 1000))
    .map((p) => ({ v: altAzToVector(p.alt, p.az), up: p.up }));
  const mid = at(0)[90], next = at(1)[90], along = at(0)[91];
  const top = Math.max(...at(0).map((p) => p.v[2]));
  assert.ok(Math.abs(mid.v[2] - top) < 1e-3, 'the middle is the closest, highest point');
  // The line drifts sideways as the Earth turns; the anchor must not run along it.
  const dir = along.v.map((x, i) => x - mid.v[i]);
  const len = Math.hypot(...dir);
  const slid = Math.abs(next.v.reduce((sum, x, i) => sum + (x - mid.v[i]) * dir[i] / len, 0));
  const moved = apart(next.v, mid.v);
  assert.ok(slid < moved * 0.2, `slid ${slid} along the line of ${moved} moved`);
});

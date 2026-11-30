#!/usr/bin/env node
/** Sample orb overflow and S-overlap every 250ms over the 24s loop. */
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import http from "node:http";
import { writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { rmSync, mkdirSync } from "node:fs";
import WebSocket from "/workspace/savvy-app/node_modules/ws/index.js";

const ROOT = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = process.argv[3] || join(ROOT, "../qa/karen-review/landing/orbs");
const WIDTHS = [320, 360, 390, 414, 430, 440, 1440];
const EVIDENCE_WIDTHS = [320, 390, 1440];
const SAMPLES = 96;
const PERIOD = 24000; // 250ms steps
const EVIDENCE_TIMES = [0, 3000, 6000, 9000, 12000, 15000, 18000, 21000];

function freePort() {
  return new Promise((resolve) => {
    const s = createServer();
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });
}
function serve(root, port) {
  const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".png": "image/png" };
  return http.createServer(async (req, res) => {
    try {
      let rel = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
      if (rel.endsWith("/")) rel += "index.html";
      const path = join(root, rel);
      if (!path.startsWith(root)) { res.writeHead(403); res.end(); return; }
      const data = await readFile(path);
      res.writeHead(200, { "Content-Type": types[extname(path)] || "application/octet-stream" });
      res.end(data);
    } catch { res.writeHead(404); res.end("not found"); }
  }).listen(port, "127.0.0.1");
}
function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (r) => {
      let b = "";
      r.on("data", (c) => (b += c));
      r.on("end", () => { try { resolve(JSON.parse(b)); } catch (e) { reject(e); } });
    }).on("error", reject);
  });
}
function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
async function waitFor(fn, timeout = 20000) {
  const end = Date.now() + timeout;
  let last;
  while (Date.now() < end) {
    try { return await fn(); } catch (e) { last = e; }
    await sleep(150);
  }
  throw last || new Error("timeout");
}

class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    ws.on("message", (raw) => {
      const data = JSON.parse(raw.toString());
      if (data.id && this.pending.has(data.id)) {
        const { resolve, reject } = this.pending.get(data.id);
        this.pending.delete(data.id);
        if (data.error) reject(new Error(JSON.stringify(data.error)));
        else resolve(data.result || {});
      }
    });
  }
  send(method, params = {}, sessionId, timeout = 30000) {
    const id = ++this.id;
    const msg = { id, method, params };
    if (sessionId) msg.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => { this.pending.delete(id); reject(new Error("timeout " + method)); }, timeout);
      this.pending.set(id, {
        resolve: (v) => { clearTimeout(t); resolve(v); },
        reject: (e) => { clearTimeout(t); reject(e); },
      });
      this.ws.send(JSON.stringify(msg));
    });
  }
}

const MEASURE = `
(() => {
  const wrap = document.querySelector('.card-wrap');
  const img = wrap && wrap.querySelector('img');
  if (!wrap || !img) return { error: 'no card' };
  let hit = document.getElementById('s-hit');
  if (!hit) {
    hit = document.createElement('div');
    hit.id = 's-hit';
    Object.assign(hit.style, {
      position: 'absolute',
      left: '4.2%',
      top: '5.0%',
      width: '10.5%',
      height: '24.2%',
      pointerEvents: 'none',
      zIndex: '5',
    });
    wrap.appendChild(hit);
  }
  const s = hit.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const orbs = [...document.querySelectorAll('.orbiter')].map((el, i) => {
    const r = el.getBoundingClientRect();
    const z = Number(getComputedStyle(el).zIndex);
    const label = (el.querySelector('.orb-label') || el).textContent.trim();
    const leftCut = Math.max(0, 0 - r.x);
    const rightCut = Math.max(0, r.x + r.width - vw);
    const topCut = Math.max(0, 0 - r.y);
    const bottomCut = Math.max(0, r.y + r.height - vh);
    const overflowX = Math.max(leftCut, rightCut);
    const overflowY = Math.max(topCut, bottomCut);
    return {
      i, z, label,
      x: r.x, y: r.y, w: r.width, h: r.height,
      leftCut, rightCut, topCut, bottomCut, overflowX, overflowY,
    };
  });
  function overlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }
  const S = { x: s.x, y: s.y, w: s.width, h: s.height };
  const hits = orbs.filter((o) => o.z >= 3 && overlap(o, S));
  const card = wrap.getBoundingClientRect();
  // Gap between "Store coupons" (o3) and the card's right edge (polish).
  const o3 = orbs.find((o) => /store coupons/i.test(o.label)) || orbs[2];
  const couponCardGap = o3 ? (o3.x - (card.x + card.width)) : null;
  const couponTouchesCard = o3
    ? (o3.x < card.x + card.width && o3.x + o3.w > card.x && o3.y < card.y + card.height && o3.y + o3.h > card.y)
    : false;
  const maxOverflowX = Math.max(0, ...orbs.map((o) => o.overflowX));
  const maxOverflowY = Math.max(0, ...orbs.map((o) => o.overflowY));
  return {
    s: S,
    orbs,
    hits: hits.map((o) => o.i),
    card: { x: card.x, y: card.y, w: card.width, h: card.height },
    vw, vh, maxOverflowX, maxOverflowY, couponCardGap, couponTouchesCard,
  };
})()
`;

async function main() {
  mkdirSync(OUT, { recursive: true });
  const httpPort = await freePort();
  const dbgPort = await freePort();
  const server = serve(ROOT, httpPort);
  const profile = "/tmp/savvy-site-chrome-measure";
  mkdirSync(profile, { recursive: true });
  const chrome = spawn("google-chrome", [
    "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
    "--no-first-run", "--no-default-browser-check", "--disable-extensions",
    `--user-data-dir=${profile}`, `--remote-debugging-port=${dbgPort}`,
    "--remote-allow-origins=*", "about:blank",
  ], { stdio: "ignore" });

  const ver = await waitFor(() => getJson(`http://127.0.0.1:${dbgPort}/json/version`));
  const ws = new WebSocket(ver.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.once("open", res); ws.once("error", rej); });
  const cdp = new Cdp(ws);

  async function sessionFor(url, width, reduced, height = 900, scale = 1) {
    const created = await cdp.send("Target.createTarget", { url: "about:blank" });
    const targetId = created.targetId;
    const attached = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
    const sid = attached.sessionId;
    const s = (method, params, timeout) => cdp.send(method, params, sid, timeout);
    await s("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: reduced ? "reduce" : "no-preference" }],
    });
    await s("Emulation.setDeviceMetricsOverride", {
      width, height, deviceScaleFactor: scale, mobile: width <= 500,
    });
    await s("Page.enable");
    await s("Runtime.enable");
    await s("Page.navigate", { url });
    for (let i = 0; i < 50; i++) {
      const ev = await s("Runtime.evaluate", { expression: "document.readyState", returnByValue: true });
      if (ev.result?.value === "complete") break;
      await sleep(80);
    }
    await sleep(200);
    return { s, targetId };
  }

  async function measureAt(s, t) {
    await s("Runtime.evaluate", {
      expression: `document.getAnimations().forEach(a => { a.currentTime = ${t}; a.pause(); }); 'ok'`,
      returnByValue: true,
    });
    const ev = await s("Runtime.evaluate", { expression: MEASURE, returnByValue: true });
    return ev.result?.value;
  }

  async function shotViewport(s, dest) {
    const shotRes = await s("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
      fromSurface: true,
    }, 60000);
    writeFileSync(dest, Buffer.from(shotRes.data, "base64"));
  }

  const url = `http://127.0.0.1:${httpPort}/`;
  let failed = 0;
  const report = [];
  try {
    for (const width of WIDTHS) {
      const { s, targetId } = await sessionFor(url, width, false);
      let overlaps = 0;
      let overflows = 0;
      let maxOx = 0;
      let maxOy = 0;
      const bad = [];
      let minCouponGap = Infinity;
      let couponTouches = 0;
      for (let i = 0; i < SAMPLES; i++) {
        const t = (i / SAMPLES) * PERIOD;
        const val = await measureAt(s, t);
        if (!val || val.error) {
          failed += 1;
          bad.push({ i, t, error: val?.error || "empty" });
          continue;
        }
        maxOx = Math.max(maxOx, val.maxOverflowX || 0);
        maxOy = Math.max(maxOy, val.maxOverflowY || 0);
        if (typeof val.couponCardGap === "number") {
          minCouponGap = Math.min(minCouponGap, val.couponCardGap);
        }
        if (val.couponTouchesCard) couponTouches += 1;
        const ox = (val.maxOverflowX || 0) > 0.01;
        const hit = (val.hits || []).length > 0;
        if (ox) overflows += 1;
        if (hit) overlaps += 1;
        if (ox || hit) {
          bad.push({
            i, t,
            hits: val.hits,
            maxOverflowX: val.maxOverflowX,
            maxOverflowY: val.maxOverflowY,
            orbs: val.orbs.map((o) => ({ i: o.i, label: o.label, leftCut: o.leftCut, rightCut: o.rightCut })),
          });
        }
      }
      const line = `default ${width}: ${overlaps}/${SAMPLES} S-overlap, ${overflows}/${SAMPLES} overflow, maxOverflowX=${maxOx.toFixed(3)}px maxOverflowY=${maxOy.toFixed(3)}px couponGapMin=${minCouponGap.toFixed(2)}px couponTouches=${couponTouches}`;
      console.log(line + (bad.length ? " e.g. " + JSON.stringify(bad.slice(0, 3)) : ""));
      report.push({ mode: "default", width, overlaps, overflows, samples: SAMPLES, maxOx, maxOy, minCouponGap, couponTouches, bad: bad.slice(0, 20) });
      if (overlaps || overflows) failed += 1;

      if (EVIDENCE_WIDTHS.includes(width)) {
        await s("Emulation.setDeviceMetricsOverride", {
          width, height: 900, deviceScaleFactor: 2, mobile: width <= 500,
        });
        await sleep(80);
        for (const t of EVIDENCE_TIMES) {
          await measureAt(s, t);
          const name = `orbs-${width}-t${String(t).padStart(4, "0")}.png`;
          await shotViewport(s, join(OUT, name));
          console.log("wrote", name);
        }
      }
      await cdp.send("Target.closeTarget", { targetId });

      const rm = await sessionFor(url, width, true);
      const val = await rm.s("Runtime.evaluate", { expression: MEASURE, returnByValue: true }).then((ev) => ev.result?.value);
      const n = val?.hits?.length || 0;
      const ox = val?.maxOverflowX || 0;
      const oy = val?.maxOverflowY || 0;
      console.log(`reduced ${width}: ${n} S-overlap, overflowX=${ox.toFixed(3)} overflowY=${oy.toFixed(3)} couponGap=${(val?.couponCardGap ?? NaN).toFixed(2)} couponTouches=${!!val?.couponTouchesCard}`);
      report.push({
        mode: "reduced", width, overlaps: n, overflowX: ox, overflowY: oy,
        couponCardGap: val?.couponCardGap, couponTouchesCard: val?.couponTouchesCard,
      });
      if (n || ox > 0.01) failed += 1;
      if (EVIDENCE_WIDTHS.includes(width)) {
        await rm.s("Emulation.setDeviceMetricsOverride", {
          width, height: 900, deviceScaleFactor: 2, mobile: width <= 500,
        });
        await sleep(80);
        const name = `orbs-${width}-reduced-motion.png`;
        await shotViewport(rm.s, join(OUT, name));
        console.log("wrote", name);
      }
      await cdp.send("Target.closeTarget", { targetId: rm.targetId });
    }
    writeFileSync(join(OUT, "measure-orbs.json"), JSON.stringify(report, null, 2));
  } finally {
    try { ws.close(); } catch {}
    chrome.kill("SIGTERM");
    server.close();
    await sleep(400);
    try { rmSync(profile, { recursive: true, force: true }); } catch {}
    chrome.kill("SIGKILL");
  }
  if (failed) {
    console.error("FAIL: overflow or S-overlap remains");
    process.exit(2);
  }
  console.log("PASS: 0 overflow and 0 front-layer S overlap at all sampled widths (96/24s default cycle and reduced motion).");
}

main().catch((err) => { console.error(err); process.exit(1); });

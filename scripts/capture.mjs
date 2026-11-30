#!/usr/bin/env node
import { spawn } from "node:child_process";
import { createWriteStream, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { networkInterfaces } from "node:os";
import http from "node:http";
import { readFile } from "node:fs/promises";
import WebSocket from "/workspace/savvy-app/node_modules/ws/index.js";

const ROOT = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = process.argv[3] || join(ROOT, "../qa/karen-review/landing");
const PAGES = [
  ["home", "/"],
  ["privacy", "/privacy/"],
  ["terms", "/terms/"],
];
const WIDTHS = [320, 390, 1440];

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
  const types = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".png": "image/png",
    ".xml": "application/xml",
    ".txt": "text/plain; charset=utf-8",
    ".json": "application/json",
  };
  return http.createServer(async (req, res) => {
    try {
      let rel = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
      if (rel.endsWith("/")) rel += "index.html";
      const path = join(root, rel);
      if (!path.startsWith(root)) {
        res.writeHead(403); res.end(); return;
      }
      const data = await readFile(path);
      res.writeHead(200, { "Content-Type": types[extname(path)] || "application/octet-stream" });
      res.end(data);
    } catch {
      res.writeHead(404); res.end("not found");
    }
  }).listen(port, "127.0.0.1");
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (r) => {
      let b = "";
      r.on("data", (c) => (b += c));
      r.on("end", () => {
        try { resolve(JSON.parse(b)); } catch (e) { reject(e); }
      });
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
      const t = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error("timeout " + method));
      }, timeout);
      this.pending.set(id, {
        resolve: (v) => { clearTimeout(t); resolve(v); },
        reject: (e) => { clearTimeout(t); reject(e); },
      });
      this.ws.send(JSON.stringify(msg));
    });
  }
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const httpPort = await freePort();
  const dbgPort = await freePort();
  const server = serve(ROOT, httpPort);
  const profile = "/tmp/savvy-site-chrome-profile";
  mkdirSync(profile, { recursive: true });
  const chrome = spawn("google-chrome", [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    `--user-data-dir=${profile}`,
    `--remote-debugging-port=${dbgPort}`,
    "--remote-allow-origins=*",
    "about:blank",
  ], { stdio: ["ignore", "inherit", "inherit"] });

  const ver = await waitFor(() => getJson(`http://127.0.0.1:${dbgPort}/json/version`));
  const ws = new WebSocket(ver.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.once("open", res); ws.once("error", rej); });
  const cdp = new Cdp(ws);

  async function shot(path, width, reduced, dest, opts = {}) {
    const url = `http://127.0.0.1:${httpPort}${path}`;
    const created = await cdp.send("Target.createTarget", { url: "about:blank" });
    const targetId = created.targetId;
    const attached = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
    const sid = attached.sessionId;
    const s = (method, params, timeout) => cdp.send(method, params, sid, timeout);
    await s("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: reduced ? "reduce" : "no-preference" }],
    });
    const scale = opts.scale ?? 2;
    const beyond = opts.viewportOnly ? false : true;
    const viewportHeight = 900;
    await s("Emulation.setDeviceMetricsOverride", {
      width, height: 900, deviceScaleFactor: scale, mobile: width <= 500,
    });
    await s("Page.enable");
    await s("Runtime.enable");
    await s("Page.navigate", { url });
    let ready = false;
    for (let i = 0; i < 50; i++) {
      const ev = await s("Runtime.evaluate", { expression: "document.readyState", returnByValue: true });
      if (ev.result?.value === "complete") { ready = true; break; }
      await sleep(100);
    }
    if (!ready) console.warn("not complete", path, width, reduced);
    await sleep(200);
    const metrics = await s("Runtime.evaluate", {
      expression: "Math.max(document.body.scrollHeight, document.documentElement.scrollHeight, document.body.offsetHeight, document.documentElement.offsetHeight)",
      returnByValue: true,
    });
    const fullHeight = Math.max(Number(metrics.result?.value) || 900, 700);
    const height = opts.viewportOnly ? viewportHeight : fullHeight;
    await s("Emulation.setDeviceMetricsOverride", {
      width, height, deviceScaleFactor: scale, mobile: width <= 500,
    });
    await sleep(300);
    if (!reduced) {
      await s("Runtime.evaluate", {
        expression: "document.getAnimations().forEach(a => { a.currentTime = 0; a.pause(); }); 'ok'",
        returnByValue: true,
      });
      await sleep(100);
    }
    const shotRes = await s("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: beyond,
      fromSurface: true,
    }, 60000);
    writeFileSync(dest, Buffer.from(shotRes.data, "base64"));
    await cdp.send("Target.closeTarget", { targetId });
    console.log(`wrote ${dest} (${width}x${height} @${scale}x beyond=${beyond})`);
  }

  try {
    // Home: 2x full page, default and reduced motion.
    for (const width of WIDTHS) {
      await shot("/", width, false, join(OUT, `home-${width}.png`));
    }
    for (const width of WIDTHS) {
      await shot("/", width, true, join(OUT, `home-${width}-reduced-motion.png`));
    }
    // Legal: 2x first viewport, then 1x full page.
    for (const [name, path] of [["privacy", "/privacy/"], ["terms", "/terms/"]]) {
      for (const width of WIDTHS) {
        await shot(path, width, false, join(OUT, `${name}-${width}-top.png`), { scale: 2, viewportOnly: true });
        await shot(path, width, false, join(OUT, `${name}-${width}.png`), { scale: 1, viewportOnly: false });
      }
    }
  } finally {
    ws.close();
    chrome.kill("SIGTERM");
    server.close();
    await sleep(500);
    try { rmSync(profile, { recursive: true, force: true }); } catch {}
    chrome.kill("SIGKILL");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

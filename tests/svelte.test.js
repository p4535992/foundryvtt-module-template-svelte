import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { setImmediate } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import test from "node:test";
import { JSDOM } from "jsdom";
import { runBuild } from "../build/build.ts";
import { PROJECT_ROOT } from "../build/config.ts";
import { MODULE_ID, MODULE_PATH } from "../src/scripts/constants.ts";

test("the production module mounts, updates and cleans up a real Svelte settings component", async (t) => {
  const parent = path.join(PROJECT_ROOT, ".test-tmp");
  await fs.mkdir(parent, { recursive: true });
  const outRoot = await fs.mkdtemp(path.join(parent, "svelte-"));
  t.after(() => fs.rm(outRoot, { recursive: true, force: true }));
  await runBuild({ outRoot });
  const output = path.join(outRoot, MODULE_ID);
  const translations = JSON.parse(await fs.readFile(path.join(output, "lang/en.json"), "utf8"));

  const dom = new JSDOM("<!doctype html><body></body>", { url: "http://localhost/game" });
  t.after(() => dom.window.close());
  const { document } = dom.window;
  function install(name, value) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else delete globalThis[name];
    });
  }
  for (const name of [
    "window",
    "document",
    "Element",
    "HTMLElement",
    "Node",
    "Text",
    "Comment",
    "Event",
    "navigator",
    "customElements",
  ]) {
    install(name, dom.window[name]);
  }

  class ApplicationV2 {
    async render(options) {
      if (!this.content) this.content = document.body.appendChild(document.createElement("section"));
      this._replaceHTML(await this._renderHTML({}, options), this.content, options);
      return this;
    }
    _tearDown() {
      this.content.remove();
      this.content = null;
    }
  }

  const handlers = new Map();
  install("Hooks", {
    once: (hook, fn) => handlers.set(hook, fn),
    on: (hook, fn) => {
      assert.equal(handlers.has(hook), false, hook);
      handlers.set(hook, fn);
      return fn;
    },
    off: (hook, fn) => {
      assert.equal(handlers.get(hook), fn);
      handlers.delete(hook);
    },
    callAll: (hook, ...args) => handlers.get(hook)?.(...args),
  });
  install("foundry", { applications: { api: { ApplicationV2, DialogV2: class {} } } });
  install("CONFIG", { queries: {} });
  const record = {
    version: "14.0.0",
    bugs: "https://example.org/issues",
    socket: true,
    toObject: () => ({ socket: true }),
    toJSON: () => ({ socket: true }),
  };
  let debug = false;
  let changed;
  const writes = [];
  install("game", {
    modules: new Map([[MODULE_ID, record]]),
    i18n: { localize: (key) => key.split(".").reduce((object, part) => object[part], translations) },
    settings: {
      registerMenu() {},
      register: (_id, _key, options) => (changed = options.onChange),
      get: () => debug,
      async set(id, key, value) {
        writes.push([id, key, value]);
        await setImmediate();
        debug = value;
        changed(debug);
      },
    },
  });
  await import(pathToFileURL(path.join(output, "module.js")).href);
  for (const hook of ["init", "setup", "ready"]) await handlers.get(hook)();
  assert.equal(record.api.ready, true);
  const event = `${MODULE_ID}.debugChanged`;
  assert.equal(handlers.has(event), false);
  const panel = document.createElement("form");
  panel.innerHTML = `<div class="form-group"><input name="${MODULE_ID}.debug"></div>`;
  for (let i = 0; i < 2; i++) handlers.get("renderSettingsConfig")({}, panel);
  assert.equal(panel.querySelectorAll("button").length, 1);
  panel.querySelector("button").click();
  const app = await record.api.openSettings();
  const button = app.content.querySelector("button");
  assert.equal(app.constructor.DEFAULT_OPTIONS.id, `${MODULE_ID}-settings`);
  assert.equal(app.content.querySelector("img").getAttribute("src"), `${MODULE_PATH}/assets/module-icon.svg`);
  assert.equal(app.content.querySelector("a").href, record.bugs);
  assert.equal(button.getAttribute("aria-pressed"), "false");
  assert.match(button.textContent, /Enable debug logging/);
  assert.equal(handlers.has(event), true);
  button.click();
  button.click();
  await Promise.resolve();
  assert.equal(button.disabled, true);
  await setImmediate();
  assert.deepEqual(writes, [[MODULE_ID, "debug", true]]);
  assert.equal(button.disabled, false);
  assert.equal(button.getAttribute("aria-pressed"), "true");
  assert.match(button.textContent, /Disable debug logging/);
  debug = false;
  changed(debug);
  await Promise.resolve();
  assert.equal(button.getAttribute("aria-pressed"), "false");

  const errors = t.mock.method(console, "error", () => {});
  const failedWrite = t.mock.method(globalThis.game.settings, "set", async () => {
    throw new Error("Write failed");
  });
  button.click();
  await setImmediate();
  assert.equal(errors.mock.callCount(), 1);
  assert.match(errors.mock.calls[0].arguments[1], /Updating debug logging/);
  assert.equal(button.getAttribute("aria-pressed"), "false");
  assert.equal(button.disabled, false);
  failedWrite.mock.restore();
  errors.mock.restore();

  for (const bugs of [undefined, "invalid", "javascript:void(0)"]) {
    record.bugs = bugs;
    assert.equal(await record.api.open(), app);
    assert.equal(app.content.querySelector("button"), button);
    assert.equal(app.content.querySelector("a"), null);
  }
  const oldContent = app.content;
  app.content = document.body.appendChild(document.createElement("section"));
  await record.api.open();
  assert.equal(oldContent.childElementCount, 0);
  assert.equal(app.content.querySelectorAll("button").length, 1);
  app._tearDown({});
  assert.equal(handlers.has(event), false);
  debug = true;
  await record.api.open();
  assert.equal(app.content.querySelector("button").getAttribute("aria-pressed"), "true");
  app._tearDown({});
  assert.equal(handlers.has(event), false);
});

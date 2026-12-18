import assert from "node:assert/strict";
import test from "node:test";
import { registerIntegrations } from "../src/scripts/integrations/index.ts";

test("integrations opt in by module and system, wait for their own signal and isolate failures", async (t) => {
  const listeners = new Map();
  const host = { active: true };
  const modules = new Map([
    ["host", host],
    ["disabled", { active: false }],
  ]);
  globalThis.game = { modules, system: { id: "example" } };
  globalThis.Hooks = { once: (name, fn) => listeners.set(name, fn) };
  t.after(() => {
    delete globalThis.Hooks;
    delete globalThis.game;
  });
  const activated = [];
  const activate = (record) => activated.push(record);
  registerIntegrations();
  assert.equal(listeners.size, 0);
  registerIntegrations([
    { moduleId: "absent", readyHook: "absent.ready", activate },
    { moduleId: "disabled", readyHook: "disabled.ready", activate },
    { moduleId: "host", systemId: "other", readyHook: "wrong-system", activate },
    { moduleId: "host", systemId: "example", readyHook: "host.ready", activate },
    { moduleId: "host", activate },
    {
      moduleId: "host",
      readyHook: "fault",
      activate: async () => {
        throw new Error("host unavailable");
      },
    },
  ]);
  assert.deepEqual([...listeners.keys()], ["host.ready", "ready", "fault"]);
  assert.deepEqual(activated, []);
  const errors = t.mock.method(console, "error", () => {});
  await listeners.get("fault")();
  assert.match(errors.mock.calls[0].arguments[1], /Connecting to host/);
  await listeners.get("host.ready")();
  assert.deepEqual(activated, [host]);
  host.active = false;
  await listeners.get("ready")();
  assert.equal(activated.length, 1);
});

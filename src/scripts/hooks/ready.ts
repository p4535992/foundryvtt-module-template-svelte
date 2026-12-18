import { markModuleReady, moduleApi } from "../api.ts";
import { MODULE_ID } from "../constants.ts";
import { registerModuleSocket } from "../module-registry.ts";
import { moduleSocket } from "../socket/module-socket.ts";

/** Activate the socket and notify listeners that the module API is ready. */
export function onReady() {
  moduleSocket.activate();
  try {
    registerModuleSocket(moduleSocket);
  } catch (error) {
    moduleSocket.deactivate();
    throw error;
  }
  markModuleReady();
  Hooks.callAll(`${MODULE_ID}.ready`, moduleApi);
}

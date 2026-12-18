import { reportError } from "../logger.ts";

/** A module can expose its API in the registry or through a custom accessor on game. */
export interface Integration {
  moduleId: string;
  systemId?: string;
  readyHook?: string;
  /** Connect to the active host after its readiness signal. Check the host API before using it. */
  activate: (host: foundry.packages.Module & { api?: unknown }) => void | Promise<void>;
}

/** Add optional adapters here. An empty list keeps the module independent of other packages. */
export const integrations: Integration[] = [];

/** Subscribe during init so a host can announce readiness before Foundry's ready event. */
export function registerIntegrations(entries: readonly Integration[] = integrations) {
  for (const { moduleId, systemId, readyHook = "ready", activate } of entries) {
    if (systemId && game.system.id !== systemId) continue;
    if (!game.modules.get(moduleId)?.active) continue;

    Hooks.once(readyHook, async () => {
      const host = game.modules.get(moduleId);
      if (!host?.active) return;
      try {
        await activate(host);
      } catch (error) {
        reportError(`Connecting to ${moduleId}`, error, { notify: false });
      }
    });
  }
}

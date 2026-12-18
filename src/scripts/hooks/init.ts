import { registerIntegrations } from "../integrations/index.ts";
import { moduleApi } from "../api.ts";
import { HandlebarsHelpers } from "../handlebars-helpers.ts";
import { registerModuleApi } from "../module-registry.ts";
import { registerSettings } from "../settings.ts";
import { registerSocketHandlers } from "../socket/handlers.ts";

/**
 * Expose the module API and register settings, template helpers, and socket handlers during Foundry's
 * init hook.
 */
export function onInit() {
  registerModuleApi(moduleApi);
  registerSettings();
  HandlebarsHelpers.register();
  registerSocketHandlers();
  registerIntegrations();
}

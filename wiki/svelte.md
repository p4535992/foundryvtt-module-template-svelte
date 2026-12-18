# Svelte windows and optional integrations

The example uses Svelte 5 and Foundry VTT 14. Vite bundles the runtime with the module. Players only need the installed module. Open **Configure Settings → Foundry VTT Module Template Svelte → Module settings** to try it, or use the [public API](api/api.md).

## Follow a render

1. `ModuleApi.openSettings()` waits for readiness, imports the application on demand and shares concurrent opens. The application instance is reused after closing.
2. `ModuleSettingsApplication` supplies Foundry window options and returns a typed snapshot from `_renderHTML`. Foundry creates and positions the frame.
3. `SvelteApplication` mounts the component inside the provided content element. Each window has its own `view` store. Rendering again replaces the snapshot, keeping the component and focus intact. A replacement content element gets a fresh mount.
4. The component reads `$view` for metadata and `$debugEnabled` for the live client preference. It disables its button during a write. Foundry owns the saved value, so a failed write leaves the displayed state unchanged.
5. The first store subscriber reads the preference and listens for `<module-id>.debugChanged`. The setting's `onChange` callback updates logging and emits that event. Closing the window unmounts the component. Svelte removes the listener when the final subscriber leaves.

## Add a window

Under `src/scripts/applications/`, copy `module-settings.ts` and `components/module-settings.svelte`. Give the application its own ID derived from `MODULE_ID`. For one window per document, include the document ID. Set the title, size and classes in `DEFAULT_OPTIONS`.

Define the values the component needs in a view interface. Extend `SvelteApplication<YourView>`, set the component and implement `_renderHTML` to return the view. A component receives a readable store through its `view` prop.

```svelte
<script lang="ts">
    import type { Readable } from "svelte/store";

    let { view }: { view: Readable<{ title: string; details: string }> } = $props();
    let expanded = $state(false);
</script>

<button type="button" aria-expanded={expanded} onclick={() => (expanded = !expanded)}>
    {$view.title}
</button>
{#if expanded}
    <p>{$view.details}</p>
{/if}
```

Use local state for transient interaction. Put shared values in a store under `src/scripts/stores/`. If a store subscribes to Foundry hooks, return a cleanup function from the store's start callback, as in `debug.ts`. Close the application through Foundry so the frame and component share the same lifetime.

Add labels under the current manifest ID in `src/lang/en.json`. Use `game.i18n.localize(translationKey(key))` in a component. Vite includes the module ID in scoped CSS hashes. Put shared styles under `.#{$module-id}` in `src/styles/module.scss`. When changing the ID, update each [translation root](configuration.md#module-identity) manually.

## Connect an optional module

The list in `src/scripts/integrations/index.ts` starts empty. Each entry checks the active module and optional system ID during `init`. The adapter listens once for the host's readiness hook, which defaults to Foundry's `ready`. The host must still be active when the hook fires. Failure is logged separately so the standalone module can finish starting.

For a host that offers a registration method, replace the empty array with an entry like this and import `moduleApi` from `../api.ts`. The names below are placeholders for the host's documented contract.

```ts
export const integrations: Integration[] = [
    {
        moduleId: "example-host",
        systemId: "example-system",
        readyHook: "example-host.ready",
        activate(host) {
            const api = host.api;
            if (!api || typeof api !== "object" || !("registerPanel" in api)) return;
            if (typeof api.registerPanel !== "function") return;
            api.registerPanel(moduleApi.id, () => moduleApi.openSettings());
        },
    },
];
```

Omit `systemId` to support any game system. When the host exposes an API on `game` or provides separate versions for a system, put that lookup and version selection inside the adapter. Register callbacks at the host's signal and defer work that needs this module's readiness until the callback runs. Check user permissions at the operation boundary, including the receiving side of remote calls.

If a derived module requires another package in every world, declare that dependency in `src/module.json` under `relationships.requires` and provide an actionable startup error for incompatible versions.

## Test the boundary

Run `npm run check`. The DOM test exercises the compiled component and a simulated Foundry frame. In a licensed world, test repeated opens, keyboard focus, a change through Configure Settings, closing, and reopening. For an adapter, also try a disabled host and a world with a different system.

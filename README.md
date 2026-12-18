# Foundry VTT Module Template Svelte

![Latest Release Download Count](https://img.shields.io/github/downloads/p4535992/foundryvtt-module-template-svelte/latest/module.zip?color=2b82fc&label=DOWNLOADS&style=for-the-badge)
[![Forge Installs](https://img.shields.io/badge/dynamic/json?label=Forge%20Installs&query=package.installs&suffix=%25&url=https%3A%2F%2Fforge-vtt.com%2Fapi%2Fbazaar%2Fpackage%2Ffoundryvtt-module-template-svelte&colorB=006400&style=for-the-badge)](https://forge-vtt.com/bazaar#package=foundryvtt-module-template-svelte)
![Foundry Core Compatible Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fraw.githubusercontent.com%2Fp4535992%2Ffoundryvtt-module-template-svelte%2Fmain%2Fsrc%2Fmodule.json&label=Foundry%20Version&query=$.compatibility.verified&colorB=orange&style=for-the-badge)
![Latest Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fraw.githubusercontent.com%2Fp4535992%2Ffoundryvtt-module-template-svelte%2Fmain%2Fsrc%2Fmodule.json&label=Latest%20Release&prefix=v&query=$.version&colorB=red&style=for-the-badge)
[![Foundry Hub Endorsements](https://img.shields.io/endpoint?logoColor=white&url=https%3A%2F%2Fwww.foundryvtt-hub.com%2Fwp-json%2Fhubapi%2Fv1%2Fpackage%2Ffoundryvtt-module-template-svelte%2Fshield%2Fendorsements&style=for-the-badge)](https://www.foundryvtt-hub.com/package/foundryvtt-module-template-svelte/)
![GitHub all releases](https://img.shields.io/github/downloads/p4535992/foundryvtt-module-template-svelte/total?style=for-the-badge)

[![Svelte 5](https://img.shields.io/badge/UI-Svelte%205-ff3e00)](wiki/svelte.md)
[![TypeScript](https://img.shields.io/badge/source-TypeScript-3178c6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/build-Vite-646cff)](https://vite.dev/guide/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

<!--
Maintainers and AI assistants, keep this README focused on using the module.
Follow wiki/development.md#readme-guidelines for all projects based on this template.
-->

## Summary

Build a Foundry VTT 14 module with Svelte 5, TypeScript and Vite. Try the included settings window, use the public API from a macro, or connect an optional module. The Svelte runtime ships with the build. No game system or additional module is required.

> **Working in JavaScript?** Use the [JavaScript template](https://github.com/p4535992/foundryvtt-module-template).
>
> **Working in TypeScript?** Use the [TypeScript template](https://github.com/p4535992/foundryvtt-module-template-ts).
>
> This repository is the **Svelte** version.

[Create your module](wiki/development.md#create-your-module) · [Build a Svelte window](wiki/svelte.md) · [Browse the guides](wiki/README.md) · [Explore the API](wiki/api/api.md)

## Features

- Select **Configure Settings → Foundry VTT Module Template Svelte → Module settings** to toggle diagnostic logging for your client. The window follows changes to this setting while open.
- GMs can choose **Configure Settings → your module → Reset settings to default**. After confirmation, Foundry resets the module’s visible world settings and the current user’s personal settings.
- Macros and integrations can check whether the module is ready, open its settings and request status from the GM.
- The template supports optional [libWrapper](https://github.com/ruipin/fvtt-lib-wrapper) integration and works without it.

## Installation

For a source checkout, follow the [local setup guide](wiki/development.md#local-setup). Once the first stable release is published, you can install the compiled module directly in Foundry.

1. Copy the [stable manifest URL](https://github.com/p4535992/foundryvtt-module-template-svelte/releases/latest/download/module.json). For a specific release, use the link to its `module.json` asset.
2. Open **Setup → Add-on Modules → Install Module** in Foundry.
3. Paste the link into **Manifest URL** and select **Install**.
4. Open your world and enable the module under **Manage Modules**.

For an offline installation, extract the release’s `module.zip` into `Data/modules/` and enable the module in your world.

## Issues

To report a bug or request a feature, visit the project’s [GitHub Issues page](https://github.com/p4535992/foundryvtt-module-template-svelte/issues) and search for similar issues. If you don’t find a match, select **New issue**.

## License

See **[Third-party notices](THIRD_PARTY_NOTICES.md)** for the Svelte runtime and shim notices, the optional module’s LGPLv3 license, and Foundry’s platform terms.

- **Module template** — MIT License. Copyright (c) 2025 p4535992 and Derek Fredrickson. See the [project license](LICENSE).
- **Svelte runtime** — MIT License. Copyright (c) 2016–2026 Svelte Contributors.
- **Bundled libWrapper shim** — MIT License. Copyright © 2021 fvtt-lib-wrapper Rui Pinheiro. See the [upstream shim license](https://github.com/ruipin/fvtt-lib-wrapper/blob/master/shim/LICENSE).
- **Optional libWrapper module** — the separately installed library uses the GNU Lesser General Public License, version 3. See the [libWrapper project](https://github.com/ruipin/fvtt-lib-wrapper) and its [license](https://github.com/ruipin/fvtt-lib-wrapper/blob/master/LICENSE).
- **Foundry Virtual Tabletop** — the platform has its own [End User License Agreement](https://foundryvtt.com/article/license/), including the Limited License for Package Development.

Keep the licenses and attribution notices with any copy you distribute.

### MIT terms for the template and bundled shim

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

# Verification

## Version 14.1.1

Version 14.1.1 includes a Svelte 5 settings window, a generic ApplicationV2 host, optional integration hooks, the ModuleApi readiness and settings contract, explicit identity constants, native Foundry 14 queries, and the opt-in SocketlibProxy. Development dependencies are pinned in package.json and resolved in the committed package-lock.json; use npm ci for reproducible installations.

The validation gates for this release include:

- Svelte component checks with warnings treated as failures, plus a jsdom test of the production bundle.
- Strict TypeScript checking, ESLint for TypeScript and JavaScript and a source-contract check for JSON, the three identity files, literal constants, version equality, and the manifest ID at the root of every translation file.
- Prettier formatting checks using the repository's configuration.
- Behavioral tests with the built-in Node test runner for API readiness, native query registration, caller authorization, per-user results, guarded socket alias serialization, and manual identity changes.
- Compatibility-proxy tests for instance-method signatures, handler registration and ownership, variadic arguments, return values, recipient selection, and background broadcast errors.
- Release tests for tag creation, stable and prerelease policies, interrupted uploads, draft recovery, and publication guards.
- A production Vite build and distribution validation, including byte-for-byte translation copies, injected Sass identity, and reusable settings resources.
- An isolated release build, exact-tag manifest validation, ZIP layout and checksum checks, and byte-for-byte comparison of both manifest copies.

Publication uses the explicit version entered in the Create Release workflow and requires its exact dated changelog entry. Source manifest, package, and literal MODULE_VERSION remain synchronized for development builds; release packaging stamps the selected version only into generated artifacts. Tags use strict, unprefixed SemVer. The stable channel rejects prerelease suffixes; the prerelease channel requires one.

Run `npm run check` before preparing a release. It builds the module, compiles declared source packs in a temporary directory, and verifies the combined distribution. The check leaves development compendiums in place. The GitHub Check workflow uses the same command. The Create Release workflow repeats these checks for both channels and verifies the uploaded module.json and module.zip before publishing the release.

The `SocketlibProxy` tests exercise cached access and shared readiness, registration ownership, handler names and function-reference lookup, strict caller authorization, frozen sender context, variadic JSON arguments, and preservation of `undefined` results. They also cover current-GM selection, recipient filtering without input mutation, broadcasts that do not await handlers, background error reporting, and lifecycle cleanup.

These controlled tests validate the adapter contract without emulating all socketlib behavior or establishing real Foundry delivery. The native payload/options API and per-user result map remain separate from compatibility broadcasts. Use the [migration guide](socketlib-migration.md) when choosing the interface and interpreting its promises.

## Foundry runtime validation

The automated Svelte test uses the compiled production module, a simulated Foundry frame and a DOM provided by jsdom. It covers the launcher, double clicks, write failures, external updates, frame replacement, close and reopen. A licensed Foundry world is required to verify the native window frame, persisted settings and real multi-client delivery.

Run the [runtime smoke tests](runtime.md) and [adapter checks](socketlib-migration.md#runtime-validation) on the intended Foundry build. Record the build and client roles with the results.

## Maintaining the verification record

Keep release-specific test results separate from compatibility claims. Adding a dependency, integration, compendium, or permission-sensitive feature may require additional focused checks. Record the exact Foundry build and client roles used when completing runtime validation.

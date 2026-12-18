# Changelog

## [Unreleased]

### Changed

- Translation JSON files now use the current manifest ID as their only root key. The build validates and copies them unchanged.

### Removed

- Removed the module renaming command. Set the module identity directly in the manifest, package, constants and language files.

## [14.1.1] - 2026-12-18

### Added

- Introduce the Foundry VTT 14 module template with Svelte 5, TypeScript, Sass and Vite.
- Provide a reusable ApplicationV2 host, a localized settings window and a reactive store for client preferences.
- Include optional integration hooks, the public module API, native queries and the template family's development and packaging tools.

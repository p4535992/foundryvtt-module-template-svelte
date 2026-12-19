# Changelog

## [Unreleased]

## [14.1.4] - 2026-12-19

### Fixed

- Package only runtime files from `src/` and compiled packs. Keep the wiki, tests and repository documents out of the module ZIP.

## [14.1.3] - 2026-12-18

### Changed

- The check and release workflows use Node.js 24.24.0 and npm 11.21.3 for reproducible installs from the committed lockfile.
- The README links directly to the other two module templates.
- Translation JSON files now use the current manifest ID as their only root key. The build validates and copies them unchanged.

### Removed

- Removed the module renaming command. Set the module identity directly in the manifest, package, constants and language files.

## [14.1.1] - 2026-12-18

### Added

- Introduce the Foundry VTT 14 module template with Svelte 5, TypeScript, Sass and Vite.
- Provide a reusable ApplicationV2 host, a localized settings window and a reactive store for client preferences.
- Include optional integration hooks, the public module API, native queries and the template family's development and packaging tools.

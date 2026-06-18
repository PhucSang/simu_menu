# Simu Menu

A minimal SillyTavern UI extension that adds a panel to the Extensions drawer with an **Enable/Disable** checkbox. State is persisted across sessions via SillyTavern's `extensionSettings`.

This is a starting template intended to be extended with more functionality.

## Features

- Adds a collapsible "Simu Menu" panel in the Extensions drawer.
- Single checkbox to enable/disable the extension's behavior.
- Persisted state (saved via `saveSettingsDebounced`).
- Lifecycle hooks (`onEnable` / `onDisable`) wired up.
- Uses the stable `SillyTavern.getContext()` API.

## Installation

### Option A: Install for all users (recommended for development)

Copy (or symlink) this folder to:

```
<SillyTavern>/public/scripts/extensions/third-party/simu_menu
```

### Option B: Install for current user

Copy this folder to:

```
<SillyTavern>/data/<your-user-handle>/extensions/simu_menu
```

Then reload SillyTavern (F5). Open the **Extensions** drawer and look for the
**Simu Menu** panel.

## Usage

1. Open the **Extensions** drawer (magic wand icon).
2. Expand the **Simu Menu** panel.
3. Tick **Enable Simu Menu** to enable; untick to disable.
4. A toast notification confirms the change, and the state is saved.

## File structure

```
simu_menu/
├── manifest.json    # Extension metadata
├── index.js         # Entry point (settings + UI)
├── settings.html    # Handlebars UI template
├── style.css        # Panel styles
└── README.md        # This file
```

## Development notes

- Settings are stored at `extensionSettings.simu_menu = { enabled: boolean }`.
- The UI is appended to `#extensions_settings2` on the `APP_READY` event.
- The template is rendered via `renderExtensionTemplateAsync('third-party/simu_menu', 'settings', data)`.
- Keep the folder name `simu_menu` consistent with the `MODULE_NAME` in `index.js` so template paths resolve correctly.

## License

AGPL-3.0
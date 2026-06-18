/**
 * Simu Menu - A minimal SillyTavern UI extension.
 * Adds a panel to the Extensions drawer with an Enable/Disable checkbox.
 */
import { getContext } from "../../../../script.js";

const MODULE_NAME = "simu_menu";
const EXTENSION_FOLDER = "third-party/simu_menu";

const defaultSettings = Object.freeze({
    enabled: false,
});

/**
 * Get (or initialize) the extension settings.
 */
function getSettings() {
    const { extensionSettings } = getContext();

    if (!extensionSettings[MODULE_NAME]) {
        extensionSettings[MODULE_NAME] = structuredClone(defaultSettings);
    }

    // Ensure all default keys exist (helpful after updates)
    for (const key of Object.keys(defaultSettings)) {
        if (!Object.hasOwn(extensionSettings[MODULE_NAME], key)) {
            extensionSettings[MODULE_NAME][key] = defaultSettings[key];
        }
    }

    return extensionSettings[MODULE_NAME];
}

/**
 * Build and append the settings panel to the Extensions drawer.
 */
async function appendSettingsPanel() {
    const { extensionSettings, saveSettingsDebounced, renderExtensionTemplateAsync } =
        getContext();
    const settings = getSettings();

    // Render the Handlebars template
    const html = await renderExtensionTemplateAsync(EXTENSION_FOLDER, "settings", {
        enabled: settings.enabled,
    });

    // Append to the extensions settings panel
    $("#extensions_settings2").append(html);

    // Bind the checkbox
    $("#simu_menu_enable").on("change", function () {
        const checked = Boolean($(this).prop("checked"));
        const currentSettings = getSettings();
        currentSettings.enabled = checked;
        saveSettingsDebounced();

        if (checked) {
            toastr.info("Simu Menu enabled", "", { timeOut: 2000 });
            console.log(`[${MODULE_NAME}] Enabled`);
        } else {
            toastr.info("Simu Menu disabled", "", { timeOut: 2000 });
            console.log(`[${MODULE_NAME}] Disabled`);
        }
    });
}

/**
 * Update the checkbox UI to match the stored settings.
 */
function syncUiFromSettings() {
    const settings = getSettings();
    $("#simu_menu_enable").prop("checked", settings.enabled);
}

// ---- Lifecycle hooks ----

export function onEnable() {
    console.log(`[${MODULE_NAME}] Lifecycle: extension enabled`);
}

export function onDisable() {
    console.log(`[${MODULE_NAME}] Lifecycle: extension disabled`);
}

// ---- Initialization ----

const { eventSource, event_types } = getContext();

// APP_READY fires once the app is fully loaded and ready to use.
// It auto-fires for any listener attached after the app is ready.
eventSource.on(event_types.APP_READY, async () => {
    try {
        // Ensure settings exist
        getSettings();

        // Append the UI panel
        await appendSettingsPanel();

        // Sync the checkbox with stored settings
        syncUiFromSettings();

        console.log(`[${MODULE_NAME}] Loaded and ready.`);
    } catch (error) {
        console.error(`[${MODULE_NAME}] Failed to initialize:`, error);
    }
});
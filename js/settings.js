import Storage from "./storage.js";

/* ==========================================================
   CLAVE DE ALMACENAMIENTO
========================================================== */

const SETTINGS_KEY = "password-generator-settings";

/* ==========================================================
   CONFIGURACIÓN POR DEFECTO
========================================================== */

const defaultSettings = {

    length: 12,

    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,

    excludeAmbiguous: false

};

/* ==========================================================
   GUARDAR CONFIGURACIÓN
========================================================== */

export function saveSettings(settings) {

    Storage.save(SETTINGS_KEY, settings);

}

/* ==========================================================
   CARGAR CONFIGURACIÓN
========================================================== */

export function loadSettings() {

    return Storage.load(SETTINGS_KEY, defaultSettings);

}

/* ==========================================================
   APLICAR CONFIGURACIÓN AL DOM
========================================================== */

export function applySettings(DOM) {

    const settings = loadSettings();

    DOM.lengthInput.value = settings.length;

    DOM.uppercase.checked = settings.uppercase;
    DOM.lowercase.checked = settings.lowercase;
    DOM.numbers.checked = settings.numbers;
    DOM.symbols.checked = settings.symbols;

    DOM.ambiguous.checked = settings.excludeAmbiguous;

    return settings;

}
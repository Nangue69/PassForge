import DOM from "./dom.js";

import { generatePassword } from "./generator.js";
import { calculateStrength } from "./strength.js";
import { copyToClipboard } from "./clipboard.js";

import {
    applySettings,
    saveSettings
} from "./settings.js";

import {
    loadHistory,
    savePasswordToHistory,
    clearHistory
} from "./history.js";

import {
    updatePassword,
    togglePasswordVisibility,
    updateLength,
    updateStrengthUI,
    showFeedback,
    renderHistory
} from "./ui.js";

import {
    getCurrentLanguage,
    saveLanguage,
    translatePage
} from "./i18n.js";

import { translate } from "./i18n.js";

import {
    getCurrentTheme,
    applyTheme,
    toggleTheme
} from "./theme.js";

/* ==========================================================
   ESTADO DE LA APP
========================================================== */

let currentPassword = "";

/* ==========================================================
   CONFIGURACIÓN ACTUAL
========================================================== */

function getOptions() {
    return {
        length: Number(DOM.lengthInput.value),

        uppercase: DOM.uppercase.checked,
        lowercase: DOM.lowercase.checked,
        numbers: DOM.numbers.checked,
        symbols: DOM.symbols.checked,

        excludeAmbiguous: DOM.ambiguous.checked
    };
}

/* ==========================================================
   CONFIGURACIÓN PERSISTENTE
========================================================== */

function saveCurrentSettings() {
    saveSettings(getOptions());
}

/* ==========================================================
   IDIOMA
========================================================== */

function handleLanguageChange() {

    const language = DOM.languageSelector.value;

    saveLanguage(language);

    translatePage(language);

}

/* ==========================================================
   GENERAR CONTRASEÑA
========================================================== */

function handleGenerate() {
    try {
        const options = getOptions();

        const password = generatePassword(options);

        currentPassword = password;

        updatePassword(DOM, password);

        const strength = calculateStrength(password);

        updateStrengthUI(DOM, strength);

        const history = savePasswordToHistory(password);

        renderHistory(DOM, history, {
            label: translate("history.copy"),
            handler: handleCopyFromHistory
        });

    } catch (error) {
        showFeedback(DOM, error.message, false);
    }
}

/* ==========================================================
   COPIAR CONTRASEÑA
========================================================== */

async function handleCopy() {
    const result = await copyToClipboard(currentPassword);

    showFeedback(
        DOM,
        translate(result.messageKey),
        result.success
    );
}
async function handleCopyFromHistory(password) {
    const result = await copyToClipboard(password);

    showFeedback(
        DOM,
        translate(result.messageKey),
        result.success
    );
}

/* ==========================================================
   VISIBILIDAD
========================================================== */

function handleToggleVisibility() {
    togglePasswordVisibility(DOM);
}

/* ==========================================================
   SLIDER
========================================================== */

function handleSlider() {
    updateLength(DOM, DOM.lengthInput.value);

    saveCurrentSettings();
}

/* ==========================================================
   HISTORIAL
========================================================== */

function handleClearHistory() {
    const history = clearHistory();

    renderHistory(DOM, history, {
        label: translate("history.copy"),
        handler: handleCopyFromHistory
    });

    showFeedback(DOM, "Historial eliminado", true);
}

/* ==========================================================
   EVENTOS
========================================================== */

function addEvents() {
    DOM.generateButton.addEventListener("click", (event) => {
        event.preventDefault();

        handleGenerate();
    });

    DOM.copyPassword.addEventListener("click", handleCopy);

    DOM.togglePassword.addEventListener("click", handleToggleVisibility);

    DOM.lengthInput.addEventListener("input", handleSlider);

    DOM.uppercase.addEventListener("change", saveCurrentSettings);
    DOM.lowercase.addEventListener("change", saveCurrentSettings);
    DOM.numbers.addEventListener("change", saveCurrentSettings);
    DOM.symbols.addEventListener("change", saveCurrentSettings);
    DOM.ambiguous.addEventListener("change", saveCurrentSettings);

    DOM.clearHistory.addEventListener("click", handleClearHistory);
    DOM.languageSelector.addEventListener(
        "change",
        handleLanguageChange
    );
    DOM.languageSelector.addEventListener("change", handleLanguageChange);
    DOM.themeToggle.addEventListener("click", handleThemeToggle);
}

function handleThemeToggle() {
    const theme = toggleTheme();

    DOM.themeToggle.textContent = theme === "light" ? "🌙" : "☀️";
}

/* ==========================================================
   INIT
========================================================== */

function init() {
    applySettings(DOM);

    const language = getCurrentLanguage();

    DOM.languageSelector.value = language;

    translatePage(language);

    addEvents();

    handleSlider();

    renderHistory(DOM, history, {
        label: translate("history.copy"),
        handler: handleCopyFromHistory
    });

    handleGenerate();
}

const theme = getCurrentTheme();

applyTheme(theme);

DOM.themeToggle.textContent = theme === "light" ? "🌙" : "☀️";

init();
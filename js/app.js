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
    translatePage,
    translate
} from "./i18n.js";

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
   HISTORIAL
========================================================== */

function renderCurrentHistory() {
    renderHistory(DOM, loadHistory(), {
        label: translate("history.copy"),
        handler: handleCopyFromHistory
    });
}

function handleClearHistory() {
    clearHistory();

    renderCurrentHistory();

    showFeedback(
        DOM,
        translate("messages.historyCleared"),
        true
    );
}

/* ==========================================================
   IDIOMA
========================================================== */

function handleLanguageChange() {
    const language = DOM.languageSelector.value;

    saveLanguage(language);
    translatePage(language);
    renderCurrentHistory();
}

/* ==========================================================
   TEMA
========================================================== */

function updateThemeButton(theme) {
    DOM.themeToggle.textContent = theme === "light" ? "🌙" : "☀️";
}

function handleThemeToggle() {
    const theme = toggleTheme();

    updateThemeButton(theme);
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

        savePasswordToHistory(password);

        renderCurrentHistory();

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
    DOM.languageSelector.addEventListener("change", handleLanguageChange);
    DOM.themeToggle.addEventListener("click", handleThemeToggle);
}

/* ==========================================================
   PWA
========================================================== */

function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) {
        return;
    }

    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("./service-worker.js")
            .catch((error) => {
                console.error("Service Worker registration failed:", error);
            });
    });
}

/* ==========================================================
   INIT
========================================================== */

function init() {
    applySettings(DOM);

    const language = getCurrentLanguage();
    DOM.languageSelector.value = language;
    translatePage(language);

    const theme = getCurrentTheme();
    applyTheme(theme);
    updateThemeButton(theme);

    addEvents();

    handleSlider();
    renderCurrentHistory();
    handleGenerate();

    registerServiceWorker();
}

init();
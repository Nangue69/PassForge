/* ==========================================================
   PASSFORGE
   I18N.JS
   Version 2.1.0
========================================================== */

import Storage from "./storage.js";

const LANGUAGE_KEY = "passforge-language";
const DEFAULT_LANGUAGE = "es";

const translations = {
    es: {
        meta: {
            title: "PassForge | Generador de Contraseñas",
            description: "Generador de contraseñas seguras desarrollado con HTML5, CSS3 y JavaScript Vanilla."
        },

        app: {
            title: "PassForge",
            subtitle: "Genera contraseñas seguras directamente desde tu navegador."
        },

        controls: {
            languageLabel: "Idioma",
            themeToggle: "Cambiar tema"
        },

        password: {
            label: "Contraseña"
        },

        settings: {
            title: "Opciones",
            length: "Longitud",
            uppercase: "Mayúsculas",
            lowercase: "Minúsculas",
            numbers: "Números",
            symbols: "Caracteres especiales",
            ambiguous: "Excluir caracteres ambiguos"
        },

        strength: {
            title: "Fortaleza",
            empty: "Vacía",
            weak: "Débil",
            medium: "Media",
            strong: "Fuerte",
            veryStrong: "Muy fuerte"
        },

        buttons: {
            generate: "Generar contraseña",
            showPassword: "Mostrar contraseña",
            hidePassword: "Ocultar contraseña",
            copyPassword: "Copiar contraseña"
        },

        history: {
            title: "Historial",
            clear: "Vaciar historial",
            empty: "Todavía no hay contraseñas en el historial.",
            copy: "Copiar",
            showPassword: "Mostrar contraseña del historial",
            hidePassword: "Ocultar contraseña del historial",
            copyPassword: "Copiar contraseña del historial"
        },

        messages: {
            copied: "Contraseña copiada",
            copyError: "Error al copiar",
            noPassword: "No hay contraseña para copiar",
            historyCleared: "Historial eliminado",
            noCharacters: "No hay caracteres seleccionados"
        },

        footer: {
            privacy: "Todas las contraseñas se generan localmente en tu navegador. Ningún dato es enviado a Internet."
        }
    },

    en: {
        meta: {
            title: "PassForge | Password Generator",
            description: "Secure password generator built with HTML5, CSS3 and Vanilla JavaScript."
        },

        app: {
            title: "PassForge",
            subtitle: "Generate strong passwords directly in your browser."
        },

        controls: {
            languageLabel: "Language",
            themeToggle: "Change theme"
        },

        password: {
            label: "Password"
        },

        settings: {
            title: "Options",
            length: "Length",
            uppercase: "Uppercase",
            lowercase: "Lowercase",
            numbers: "Numbers",
            symbols: "Special characters",
            ambiguous: "Exclude ambiguous characters"
        },

        strength: {
            title: "Strength",
            empty: "Empty",
            weak: "Weak",
            medium: "Medium",
            strong: "Strong",
            veryStrong: "Very strong"
        },

        buttons: {
            generate: "Generate password",
            showPassword: "Show password",
            hidePassword: "Hide password",
            copyPassword: "Copy password"
        },

        history: {
            title: "History",
            clear: "Clear history",
            empty: "There are no passwords in the history yet.",
            copy: "Copy",
            showPassword: "Show history password",
            hidePassword: "Hide history password",
            copyPassword: "Copy history password"
        },

        messages: {
            copied: "Password copied",
            copyError: "Copy failed",
            noPassword: "There is no password to copy",
            historyCleared: "History cleared",
            noCharacters: "No character types selected"
        },

        footer: {
            privacy: "All passwords are generated locally in your browser. No data is sent to the Internet."
        }
    }
};

function getNestedTranslation(language, key) {
    return key
        .split(".")
        .reduce((value, currentKey) => value?.[currentKey], translations[language]);
}

export function getCurrentLanguage() {
    return Storage.load(LANGUAGE_KEY, DEFAULT_LANGUAGE);
}

export function saveLanguage(language) {
    Storage.save(LANGUAGE_KEY, language);
}

export function translate(key) {
    const language = getCurrentLanguage();

    return getNestedTranslation(language, key)
        || getNestedTranslation(DEFAULT_LANGUAGE, key)
        || key;
}

export function translatePage(language = getCurrentLanguage()) {
    const selectedLanguage = translations[language] ? language : DEFAULT_LANGUAGE;

    document.documentElement.lang = selectedLanguage;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        element.textContent = getNestedTranslation(selectedLanguage, key) || key;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
        const key = element.dataset.i18nAria;
        element.setAttribute("aria-label", getNestedTranslation(selectedLanguage, key) || key);
    });

    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
        const key = element.dataset.i18nContent;
        element.setAttribute("content", getNestedTranslation(selectedLanguage, key) || key);
    });

    document.title = translations[selectedLanguage].meta.title;
}
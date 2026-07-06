import Storage from "./storage.js";

const THEME_KEY = "passforge-theme";
const DEFAULT_THEME = "light";

export function getCurrentTheme() {
    return Storage.load(THEME_KEY, DEFAULT_THEME);
}

export function saveTheme(theme) {
    Storage.save(THEME_KEY, theme);
}

export function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
}

export function toggleTheme() {
    const currentTheme = getCurrentTheme();
    const nextTheme = currentTheme === "light" ? "dark" : "light";

    saveTheme(nextTheme);
    applyTheme(nextTheme);

    return nextTheme;
}
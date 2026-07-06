/* ==========================================================
   PASSFORGE
   DOM.JS
   Version 2.1.0
========================================================== */

const DOM = {

    // App controls
    languageSelector: document.getElementById("language-selector"),
    themeToggle: document.getElementById("theme-toggle"),

    // Password
    passwordOutput: document.getElementById("password-output"),
    togglePassword: document.getElementById("toggle-password"),
    copyPassword: document.getElementById("copy-password"),

    // Slider
    lengthInput: document.getElementById("length"),
    lengthValue: document.getElementById("length-value"),

    // Options
    uppercase: document.getElementById("uppercase"),
    lowercase: document.getElementById("lowercase"),
    numbers: document.getElementById("numbers"),
    symbols: document.getElementById("symbols"),
    ambiguous: document.getElementById("ambiguous"),

    // Strength
    strengthText: document.getElementById("strength-text"),
    strengthProgress: document.getElementById("strength-progress"),

    // History
    historyList: document.getElementById("history-list"),
    clearHistory: document.getElementById("clear-history"),

    // UI
    generateButton: document.getElementById("generate-password"),
    feedback: document.getElementById("feedback")

};

export default DOM;
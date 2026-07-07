import { translate } from "./i18n.js";

/* ==========================================================
   UI - ACTUALIZACIÓN DE INTERFAZ
========================================================== */

export function updatePassword(DOM, password) {
    DOM.passwordOutput.value = password;
}

export function togglePasswordVisibility(DOM) {
    const isHidden = DOM.passwordOutput.type === "password";

    DOM.passwordOutput.type = isHidden ? "text" : "password";

    DOM.togglePassword.setAttribute(
        "aria-label",
        isHidden
            ? translate("buttons.hidePassword")
            : translate("buttons.showPassword")
    );
}

export function updateLength(DOM, value) {
    DOM.lengthValue.textContent = value;
}

export function updateStrengthUI(DOM, strength) {
    DOM.strengthText.textContent = translate(strength.labelKey);
    DOM.strengthProgress.style.width = strength.score + "%";
    DOM.strengthProgress.style.background = strength.color;
}

export function showFeedback(DOM, message, isSuccess = true) {
    DOM.feedback.textContent = message;

    DOM.feedback.style.color = isSuccess
        ? "var(--success)"
        : "var(--danger)";

    DOM.feedback.classList.add("show");

    setTimeout(() => {
        DOM.feedback.classList.remove("show");
    }, 2000);
}

export function renderHistory(DOM, history, onCopy) {
    DOM.historyList.replaceChildren();

    if (history.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.classList.add("history__empty");
        emptyItem.textContent = translate("history.empty");

        DOM.historyList.appendChild(emptyItem);
        return;
    }

    history.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.classList.add("history__item");

        const passwordText = document.createElement("span");
        passwordText.classList.add("history__password");
        passwordText.textContent = "••••••••••••••••";
        passwordText.dataset.visible = "false";

        const actions = document.createElement("div");
        actions.classList.add("history__actions");

        const toggleButton = document.createElement("button");
        toggleButton.classList.add("history__copy");
        toggleButton.type = "button";
        toggleButton.setAttribute(
            "aria-label",
            translate("history.showPassword")
        );

        const toggleIcon = document.createElement("img");
        toggleIcon.src = "./img/eye-svgrepo-com.svg";
        toggleIcon.width = 15;
        toggleIcon.height = 25;
        toggleIcon.alt = "";

        toggleButton.appendChild(toggleIcon);

        toggleButton.addEventListener("click", () => {
            const isVisible = passwordText.dataset.visible === "true";

            passwordText.textContent = isVisible
                ? "••••••••••••••••"
                : item.password;

            passwordText.dataset.visible = isVisible ? "false" : "true";

            toggleIcon.src = isVisible
                ? "./img/eye-svgrepo-com.svg"
                : "./img/eye-off-svgrepo-com.svg";

            toggleButton.setAttribute(
                "aria-label",
                isVisible
                    ? translate("history.showPassword")
                    : translate("history.hidePassword")
            );
        });

        const copyButton = document.createElement("button");
        copyButton.classList.add("history__copy");
        copyButton.type = "button";
        copyButton.setAttribute(
            "aria-label",
            translate("history.copyPassword")
        );

        const copyIcon = document.createElement("img");
        copyIcon.src = "./img/copy-svgrepo-com.svg";
        copyIcon.width = 15;
        copyIcon.height = 25;
        copyIcon.alt = "";

        copyButton.appendChild(copyIcon);

        copyButton.addEventListener("click", () => {
            onCopy.handler(item.password);
        });

        actions.appendChild(toggleButton);
        actions.appendChild(copyButton);

        listItem.appendChild(passwordText);
        listItem.appendChild(actions);

        DOM.historyList.appendChild(listItem);
    });
}
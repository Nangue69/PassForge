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
        isHidden ? "Ocultar contraseña" : "Mostrar contraseña"
    );
}

export function updateLength(DOM, value) {
    DOM.lengthValue.textContent = value;
}

export function updateStrengthUI(DOM, strength) {
    DOM.strengthText.textContent = strength.label;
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
        emptyItem.textContent = "Todavía no hay contraseñas en el historial.";

        DOM.historyList.appendChild(emptyItem);
        return;
    }

    history.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.classList.add("history__item");

        const passwordText = document.createElement("span");
        passwordText.classList.add("history__password");
        passwordText.textContent = item.password;

        const copyButton = document.createElement("button");
        copyButton.classList.add("history__copy");
        copyButton.type = "button";
        copyButton.textContent = onCopy.label;
        copyButton.setAttribute("aria-label", "Copiar contraseña del historial");

        copyButton.addEventListener("click", () => {
            onCopy.handler(item.password);
        });

        listItem.appendChild(passwordText);
        listItem.appendChild(copyButton);

        DOM.historyList.appendChild(listItem);
    });
}
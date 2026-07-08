export async function copyToClipboard(text) {
    if (!text) {
        return {
            success: false,
            messageKey: "messages.noPassword"
        };
    }

    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);

            return {
                success: true,
                messageKey: "messages.copied"
            };
        }

        const textArea = document.createElement("textarea");

        textArea.value = text;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.top = "-9999px";
        textArea.style.left = "-9999px";

        document.body.appendChild(textArea);

        textArea.focus();
        textArea.select();

        const copied = document.execCommand("copy");

        document.body.removeChild(textArea);

        return {
            success: copied,
            messageKey: copied ? "messages.copied" : "messages.copyError"
        };

    } catch {
        return {
            success: false,
            messageKey: "messages.copyError"
        };
    }
}
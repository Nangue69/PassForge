export async function copyToClipboard(text) {
    if (!text) {
        return {
            success: false,
            messageKey: "messages.noPassword"
        };
    }

    try {
        await navigator.clipboard.writeText(text);

        return {
            success: true,
            messageKey: "messages.copied"
        };

    } catch {
        return {
            success: false,
            messageKey: "messages.copyError"
        };
    }
}
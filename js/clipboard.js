
/* ==========================================================
   PORTAPAPELES
========================================================== */

/* -------------------------------
   COPIAR TEXTO
--------------------------------*/

export async function copyToClipboard(text) {

    if (!text) {

        return {

            success: false,
            message: "No hay contraseña para copiar"
        };
    }

    try {

        await navigator.clipboard.writeText(text);

        return {

            success: true,
            message: "Contraseña copiada"
        };

    } catch (error) {

        return {

            success: false,
            message: "Error al copiar"
        };
    }
}
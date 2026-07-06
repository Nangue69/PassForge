

/* ==========================================================
   EVALUADOR DE FORTALEZA
========================================================== */

/* -------------------------------
   CALCULAR PUNTUACIÓN
--------------------------------*/

export function calculateStrength(password) {

    let score = 0;

    if (!password) return { score: 0, label: "Vacía" };

    // Longitud
    if (password.length >= 8) score += 20;
    if (password.length >= 12) score += 20;
    if (password.length >= 16) score += 20;

    // Complejidad
    if (/[a-z]/.test(password)) score += 10;
    if (/[A-Z]/.test(password)) score += 10;
    if (/[0-9]/.test(password)) score += 10;
    if (/[^A-Za-z0-9]/.test(password)) score += 10;

    // Bonus de variedad
    const uniqueChars = new Set(password).size;

    if (uniqueChars > password.length * 0.6) score += 10;

    if (score > 100) score = 100;

    return getStrengthLevel(score);
}

/* -------------------------------
   NIVEL DE FORTALEZA
--------------------------------*/

function getStrengthLevel(score) {

    if (score < 30) {

        return {

            score,
            label: "Débil",
            color: "var(--danger)"
        };
    }

    if (score < 60) {

        return {

            score,
            label: "Media",
            color: "var(--warning)"
        };
    }

    if (score < 80) {

        return {

            score,
            label: "Fuerte",
            color: "#60a5fa"
        };
    }

    return {

        score,
        label: "Muy fuerte",
        color: "var(--success)"
    };
}
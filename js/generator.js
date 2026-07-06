
/* ==========================================================
   GENERADOR DE CONTRASEÑAS
========================================================== */

/* -------------------------------
   POOLS DE CARACTERES
--------------------------------*/

const CHARSETS = {

    lowercase: "abcdefghijklmnopqrstuvwxyz",
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

/* -------------------------------
   GENERADOR SEGUR0
--------------------------------*/

function getRandomValue(max) {

    const array = new Uint32Array(1);
    crypto.getRandomValues(array);

    return array[0] % max;
}

/* -------------------------------
   CONSTRUIR POOL
--------------------------------*/

function buildPool(options) {

    let pool = "";

    if (options.lowercase) pool += CHARSETS.lowercase;
    if (options.uppercase) pool += CHARSETS.uppercase;
    if (options.numbers) pool += CHARSETS.numbers;
    if (options.symbols) pool += CHARSETS.symbols;

    if (options.excludeAmbiguous) {

        pool = pool
            .replace(/[O0Il1]/g, "");

    }

    return pool;
}

/* -------------------------------
   GENERAR CONTRASEÑA
--------------------------------*/

export function generatePassword(options) {

    const pool = buildPool(options);

    if (!pool) {

        throw new Error("No hay caracteres seleccionados");
    }

    let password = "";

    for (let i = 0; i < options.length; i++) {

        const index = getRandomValue(pool.length);
        password += pool[index];
    }

    return password;
}
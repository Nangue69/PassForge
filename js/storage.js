/* ==========================================================
   STORAGE.JS
   Utilidades para trabajar con localStorage
========================================================== */

const Storage = {

    save(key, value) {

        localStorage.setItem(key, JSON.stringify(value));

    },

    load(key, defaultValue = null) {

        const data = localStorage.getItem(key);

        if (data === null) {

            return defaultValue;

        }

        try {

            return JSON.parse(data);

        } catch {

            return defaultValue;

        }

    },

    remove(key) {

        localStorage.removeItem(key);

    },

    clear() {

        localStorage.clear();

    }

};

export default Storage;
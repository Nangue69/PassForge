import Storage from "./storage.js";

const HISTORY_KEY = "password-generator-history";
const MAX_HISTORY_ITEMS = 10;

export function loadHistory() {
    return Storage.load(HISTORY_KEY, []);
}

export function savePasswordToHistory(password) {
    if (!password) return loadHistory();

    const history = loadHistory();

    if (history[0]?.password === password) {
        return history;
    }

    const newItem = {
        password,
        createdAt: new Date().toISOString()
    };

    const updatedHistory = [newItem, ...history].slice(0, MAX_HISTORY_ITEMS);

    Storage.save(HISTORY_KEY, updatedHistory);

    return updatedHistory;
}

export function clearHistory() {
    Storage.remove(HISTORY_KEY);
    return [];
}
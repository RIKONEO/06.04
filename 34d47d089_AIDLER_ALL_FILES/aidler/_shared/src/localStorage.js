// ============================================================
// AIDLER SHARED — LocalStorage Persistence
// Dane nie znikają po odświeżeniu strony
// ============================================================

export function useLocalStorage(key, initialValue) {
  const { useState, useEffect } = require("react");

  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(`aidler_${key}`);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(`aidler_${key}`, JSON.stringify(value));
    } catch {}
  }, [key, value]);

  const reset = () => {
    try { localStorage.removeItem(`aidler_${key}`); } catch {}
    setValue(initialValue);
  };

  return [value, setValue, reset];
}

export function saveToStorage(key, data) {
  try { localStorage.setItem(`aidler_${key}`, JSON.stringify(data)); } catch {}
}

export function loadFromStorage(key, fallback = null) {
  try {
    const item = localStorage.getItem(`aidler_${key}`);
    return item !== null ? JSON.parse(item) : fallback;
  } catch { return fallback; }
}

export function clearStorage(prefix = "aidler_") {
  try {
    Object.keys(localStorage)
      .filter(k => k.startsWith(prefix))
      .forEach(k => localStorage.removeItem(k));
  } catch {}
}

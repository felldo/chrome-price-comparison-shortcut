// Alle unterstützten Preisvergleichsseiten.
// Neue Seite: Eintrag hier ergänzen – Kontextmenü und Einstellungen übernehmen ihn automatisch.
export const SITES = {
  idealo: {
    name: "idealo",
    domain: "idealo.de",
    // idealo erwartet "+" statt Leerzeichen
    url: (text) =>
      `https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=${encodeURIComponent(text).replace(/%20/g, "+")}`
  },
  toppreise: {
    name: "Toppreise",
    domain: "toppreise.ch",
    url: (text) => `https://www.toppreise.ch/produktsuche?q=${encodeURIComponent(text)}`
  },
  geizhals: {
    name: "Geizhals",
    domain: "geizhals.de",
    url: (text) => `https://geizhals.de/?fs=${encodeURIComponent(text).replace(/%20/g, "+")}`
  }
};

const STORAGE_KEY = "enabledSites";

// Liefert { idealo: true, ... } – neue Seiten sind standardmäßig aktiv.
export async function getEnabledSites() {
  const { [STORAGE_KEY]: stored = {} } = await chrome.storage.sync.get(STORAGE_KEY);
  return Object.fromEntries(Object.keys(SITES).map((id) => [id, stored[id] !== false]));
}

// Speichert immer den kompletten Stand, damit sich schnelle Klicks nicht gegenseitig überschreiben.
export async function setEnabledSites(enabled) {
  await chrome.storage.sync.set({ [STORAGE_KEY]: { ...enabled } });
}

export function onEnabledSitesChanged(callback) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "sync" && STORAGE_KEY in changes) callback();
  });
}

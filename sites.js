// All supported price comparison sites.
// To add a site, add an entry here – the context menu and the settings popup pick it up automatically.
export const SITES = {
  idealo: {
    name: "idealo",
    domain: "idealo.de",
    // idealo expects "+" instead of spaces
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

// Returns { idealo: true, ... } – new sites are enabled by default.
export async function getEnabledSites() {
  const { [STORAGE_KEY]: stored = {} } = await chrome.storage.sync.get(STORAGE_KEY);
  return Object.fromEntries(Object.keys(SITES).map((id) => [id, stored[id] !== false]));
}

// Always saves the full state so quick clicks cannot overwrite each other.
export async function setEnabledSites(enabled) {
  await chrome.storage.sync.set({ [STORAGE_KEY]: { ...enabled } });
}

export function onEnabledSitesChanged(callback) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "sync" && STORAGE_KEY in changes) callback();
  });
}

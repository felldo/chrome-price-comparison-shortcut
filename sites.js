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
  },
  priceinfo: {
    name: "PriceInfo EU",
    domain: "priceinfo.eu",
    defaultEnabled: false,
    url: (text) => `https://priceinfo.eu/search?q=${encodeURIComponent(text)}`
  }
};

const STORAGE_KEY = "enabledSites";

// Saved choices take precedence over each site’s default.
export async function getEnabledSites() {
  const { [STORAGE_KEY]: stored = {} } = await chrome.storage.sync.get(STORAGE_KEY);
  return Object.fromEntries(
    Object.entries(SITES).map(([id, site]) => [id, stored[id] ?? site.defaultEnabled ?? true])
  );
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

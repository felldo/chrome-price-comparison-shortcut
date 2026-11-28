import { SITES, getEnabledSites, onEnabledSitesChanged } from "./sites.js";

const PARENT_ID = "price-compare";
const ALL_ID = "all";
const CONTEXTS = ["selection"];

// Menüaufbau serialisieren, damit sich removeAll/create bei schnellen Änderungen nicht überholen.
let rebuildChain = Promise.resolve();
function rebuildMenu() {
  rebuildChain = rebuildChain.then(buildMenu).catch((err) => console.error(err));
  return rebuildChain;
}

async function buildMenu() {
  await chrome.contextMenus.removeAll();
  const enabled = await getEnabledSites();
  const ids = Object.keys(SITES).filter((id) => enabled[id]);

  if (ids.length === 0) return;

  // Nur eine Seite aktiv: direkter Eintrag ohne Untermenü.
  if (ids.length === 1) {
    chrome.contextMenus.create({
      id: ids[0],
      title: `Auf ${SITES[ids[0]].name} suchen: "%s"`,
      contexts: CONTEXTS
    });
    return;
  }

  chrome.contextMenus.create({ id: PARENT_ID, title: 'Preisvergleich: "%s"', contexts: CONTEXTS });
  for (const id of ids) {
    chrome.contextMenus.create({
      id,
      parentId: PARENT_ID,
      title: `Auf ${SITES[id].name} suchen`,
      contexts: CONTEXTS
    });
  }
  chrome.contextMenus.create({ id: "sep", parentId: PARENT_ID, type: "separator", contexts: CONTEXTS });
  chrome.contextMenus.create({
    id: ALL_ID,
    parentId: PARENT_ID,
    title: "Auf allen suchen",
    contexts: CONTEXTS
  });
}

chrome.runtime.onInstalled.addListener(rebuildMenu);
chrome.runtime.onStartup.addListener(rebuildMenu);
onEnabledSitesChanged(rebuildMenu);

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  const text = (info.selectionText || "").trim().replace(/\s+/g, " ");
  if (!text) return;

  let targets;
  if (info.menuItemId === ALL_ID) {
    const enabled = await getEnabledSites();
    targets = Object.keys(SITES).filter((id) => enabled[id]);
  } else if (SITES[info.menuItemId]) {
    targets = [info.menuItemId];
  } else {
    return;
  }

  let index = tab ? tab.index + 1 : undefined;
  targets.forEach((id, i) => {
    chrome.tabs.create({
      url: SITES[id].url(text),
      index,
      openerTabId: tab?.id,
      active: i === 0
    });
    if (index !== undefined) index++;
  });
});

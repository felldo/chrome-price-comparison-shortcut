import { SITES, getEnabledSites, onEnabledSitesChanged } from "./sites.js";

const PARENT_ID = "price-compare";
const ALL_ID = "all";
const CONTEXTS = ["selection"];

// Serialize menu rebuilds so removeAll/create calls cannot overlap when settings change quickly.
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

  // Only one site enabled: a single entry without a submenu.
  if (ids.length === 1) {
    chrome.contextMenus.create({
      id: ids[0],
      title: `Search ${SITES[ids[0]].name} for "%s"`,
      contexts: CONTEXTS
    });
    return;
  }

  chrome.contextMenus.create({ id: PARENT_ID, title: 'Compare prices for "%s"', contexts: CONTEXTS });
  for (const id of ids) {
    chrome.contextMenus.create({
      id,
      parentId: PARENT_ID,
      title: `Search ${SITES[id].name}`,
      contexts: CONTEXTS
    });
  }
  chrome.contextMenus.create({ id: "sep", parentId: PARENT_ID, type: "separator", contexts: CONTEXTS });
  chrome.contextMenus.create({
    id: ALL_ID,
    parentId: PARENT_ID,
    title: "Search all",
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

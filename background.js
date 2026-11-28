const SITES = {
  idealo: {
    title: "Auf idealo suchen",
    // idealo erwartet "+" statt Leerzeichen
    url: (text) =>
      `https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=${encodeURIComponent(text).replace(/%20/g, "+")}`
  },
  toppreise: {
    title: "Auf Toppreise suchen",
    // Toppreise erwartet "%20" statt Leerzeichen
    url: (text) => `https://www.toppreise.ch/produktsuche?q=${encodeURIComponent(text)}`
  }
};

const PARENT_ID = "price-compare";
const BOTH_ID = "both";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: PARENT_ID,
      title: "Preisvergleich: \"%s\"",
      contexts: ["selection"]
    });
    for (const [id, site] of Object.entries(SITES)) {
      chrome.contextMenus.create({
        id,
        parentId: PARENT_ID,
        title: site.title,
        contexts: ["selection"]
      });
    }
    chrome.contextMenus.create({
      id: BOTH_ID,
      parentId: PARENT_ID,
      title: "Auf beiden suchen",
      contexts: ["selection"]
    });
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  const text = (info.selectionText || "").trim().replace(/\s+/g, " ");
  if (!text) return;

  const targets = info.menuItemId === BOTH_ID ? Object.keys(SITES) : [info.menuItemId];
  let index = tab ? tab.index + 1 : undefined;

  for (const key of targets) {
    const site = SITES[key];
    if (!site) continue;
    chrome.tabs.create({
      url: site.url(text),
      index,
      openerTabId: tab?.id,
      active: key === targets[0]
    });
    if (index !== undefined) index++;
  }
});

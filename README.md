# Price Comparison Shortcut

Chrome extension that lets you search selected text on **idealo.de**, **toppreise.ch** and **geizhals.de** straight from the right-click menu.

## Features

Select text → right-click → **Compare prices for "…"**:

- **Search idealo** – opens the idealo search
- **Search Toppreise** – opens the Toppreise search
- **Search Geizhals** – opens the Geizhals search
- **Search PriceInfo EU** (optional) – look up a model number or barcode across EU markets on [PriceInfo](https://priceinfo.eu/). Check the country, VAT and offer date before comparing totals.
- **Search all** – opens every enabled site, each in its own tab

The search opens in a new tab right next to the current one. Line breaks and repeated spaces in the selection are cleaned up first.

### Settings

Click the extension icon in the toolbar to turn each site on or off. Only enabled sites appear in the right-click menu:

- If only one site is enabled, the menu shows a single entry with no submenu.
- If no site is enabled, the menu entry is hidden.

PriceInfo EU is off by default. Enable it in the popup to add it to the menu and **Search all**.

The settings are saved with `chrome.storage.sync`, so they follow your Chrome profile across devices.

## Installation

1. Clone the repository or download and extract it as a ZIP
   ```powershell
   git clone https://github.com/felldo/chrome-price-comparison-shortcut.git
   ```
2. Open `chrome://extensions` in Chrome
3. Turn on **Developer mode** in the top right
4. Click **Load unpacked** and select the project folder

After changing the code, click ↻ on the extension in `chrome://extensions`.

## Permissions

| Permission | Why |
| --- | --- |
| `contextMenus` | Adds the right-click menu entries |
| `storage` | Remembers which sites are enabled |

The extension opens a search URL containing the selected text. The chosen site receives that query. **Search all** sends it to every enabled site.

## Adding more sites

Add an entry to the `SITES` object in [`sites.js`](sites.js). The context menu and the settings popup pick it up automatically:

```js
example: {
  name: "Example",
  domain: "example.com",
  url: (text) => `https://www.example.com/search?q=${encodeURIComponent(text)}`
}
```

New sites are enabled by default. Set `defaultEnabled: false` on an entry to make it opt-in.

## Files

| File | Contents |
| --- | --- |
| `manifest.json` | Manifest V3 of the extension |
| `sites.js` | List of sites and the saved on/off settings |
| `background.js` | Context menu and tab logic |
| `popup.html`, `popup.css`, `popup.js` | Settings popup behind the toolbar icon |
| `icons/` | Icons in 16, 48 and 128 px |

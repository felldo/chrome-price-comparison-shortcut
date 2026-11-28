# Preisvergleich Shortcut

Chrome-Extension, mit der du markierten Text per Rechtsklick direkt auf **idealo.de** und **toppreise.ch** suchen kannst.

## Funktionen

Text markieren → Rechtsklick → **Preisvergleich: "…"**:

- **Auf idealo suchen** – öffnet die idealo-Suche
- **Auf Toppreise suchen** – öffnet die Toppreise-Suche
- **Auf beiden suchen** – öffnet beide Suchen in zwei Tabs

Die Suche öffnet sich in einem neuen Tab direkt neben dem aktuellen. Zeilenumbrüche und doppelte Leerzeichen im markierten Text werden vorher bereinigt.

## Installation

1. Repository klonen oder als ZIP herunterladen und entpacken
   ```powershell
   git clone https://github.com/felldo/chrome-price-comparison-shortcut.git
   ```
2. In Chrome `chrome://extensions` öffnen
3. Oben rechts den **Entwicklermodus** aktivieren
4. **Entpackte Erweiterung laden** klicken und den Projektordner auswählen

Nach Änderungen am Code in `chrome://extensions` bei der Extension auf ↻ klicken.

## Berechtigungen

Die Extension braucht nur `contextMenus`. Sie liest keine Seiteninhalte und sendet keine Daten. Sie öffnet nur die Such-URL mit dem markierten Text.

## Weitere Seiten hinzufügen

In [`background.js`](background.js) einen Eintrag im `SITES`-Objekt ergänzen:

```js
geizhals: {
  title: "Auf Geizhals suchen",
  url: (text) => `https://geizhals.de/?fs=${encodeURIComponent(text)}`
}
```

## Dateien

| Datei | Inhalt |
| --- | --- |
| `manifest.json` | Manifest V3 der Extension |
| `background.js` | Kontextmenü und Tab-Logik |
| `icons/` | Icons in 16, 48 und 128 px |

import { SITES, getEnabledSites, setEnabledSites } from "./sites.js";

const list = document.getElementById("sites");
const status = document.getElementById("status");

function updateStatus(enabled) {
  const count = Object.values(enabled).filter(Boolean).length;
  status.textContent = count === 0 ? "Keine Seite aktiv – das Menü ist ausgeblendet." : "";
}

async function render() {
  const enabled = await getEnabledSites();

  for (const [id, site] of Object.entries(SITES)) {
    const li = document.createElement("li");
    const label = document.createElement("label");

    const text = document.createElement("span");
    text.className = "site";
    text.append(site.name);
    const domain = document.createElement("small");
    domain.textContent = site.domain;
    text.append(domain);

    const toggle = document.createElement("input");
    toggle.type = "checkbox";
    toggle.checked = enabled[id];
    toggle.addEventListener("change", async () => {
      enabled[id] = toggle.checked;
      updateStatus(enabled);
      await setEnabledSites(enabled);
    });

    label.append(text, toggle);
    li.append(label);
    list.append(li);
  }

  updateStatus(enabled);
}

render();

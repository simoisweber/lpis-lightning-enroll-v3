import { createPopup, showPopup, hidePopup, createIcon } from './modules/popup';
import { findTable, getForms, getRows } from "./modules/parser";

console.log('Injecting Content Script');

// find and add a popup to all anmelden buttons
const table = findTable()
if (table) {
    const rows = getRows(table);
    for (let i = 0; i < rows.length; i++) {
        const popup = createPopup();
        const icon = document.createElement("td");
        icon.appendChild(createIcon());
        rows[i].appendChild(icon);
        icon.addEventListener("mouseenter", () => showPopup(popup, icon))
        icon.addEventListener("mouseleave", () => hidePopup(popup))
        popup.addEventListener("mouseenter", () => showPopup(popup, icon))
        popup.addEventListener("mouseleave", () => hidePopup(popup))

    }
}


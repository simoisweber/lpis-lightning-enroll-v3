import { createAddRemoveButton } from "./modules/button"
import { findTable, getForms, getRows } from "./modules/parser";

console.log('Injecting Content Script');

// find and add a popup to all anmelden buttons
const table = findTable()
if (table) {
    const rows = getRows(table);
    for (let i = 0; i < rows.length; i++) {
        const cell = document.createElement("td");
        cell.appendChild(createAddRemoveButton());
        rows[i].appendChild(cell);

    }
}


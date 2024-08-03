import { createAddRemoveButton } from "./modules/button"
import { findTable, getForms, getRows, parseRow } from "./modules/parser";
import { addRegistration, removeRegistration } from "./modules/scheduleRegistration";

console.log('Injecting Content Script');

// find and add a popup to all anmelden buttons
const table = findTable()
if (table) {
    const rows = getRows(table);
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const data = parseRow(row);
        const cell = document.createElement("td");
        cell.appendChild(createAddRemoveButton(() => { addRegistration(data) }, () => { removeRegistration(data) }));
        row.appendChild(cell);

    }
}


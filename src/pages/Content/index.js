import { createAddRemoveButton } from "./modules/button"
import { findTable, getForms, getRows, parseRow } from "./modules/parser";
import { addRegistration, removeRegistration } from "./modules/scheduleRegistration";

console.log('Injecting Content Script');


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

    // remove all running tasks before leaving page
    window.addEventListener('beforeunload', (event) => {
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            const data = parseRow(row);
            removeRegistration(data);
        }
    });
}

// remove the 10 minute inactivity limit
var metaElement = document.querySelector('meta[http-equiv="refresh"]');
if (metaElement) {
    metaElement.remove()
    console.log("Removed 10 minute inactivity limit")
}


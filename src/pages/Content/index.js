import { createAddRemoveButton } from "./modules/button"
import { findTable, getForms, getRows, parseRow } from "./modules/parser";
import { addRegistration, removeRegistration } from "./modules/scheduleRegistration";
import { refreshTimer } from "./modules/timer";

console.log('Injecting Content Script');


// todo: display a countdown to the next registration(s)
const timer = refreshTimer()

const table = findTable()
if (table) {
    const rows = getRows(table);
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const data = parseRow(row);
        const cell = document.createElement("td");
        cell.appendChild(createAddRemoveButton(() => {
            addRegistration(data);
            timer.add(data);
        },
            () => {
                timer.remove(data);
                removeRegistration(data);
            }));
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
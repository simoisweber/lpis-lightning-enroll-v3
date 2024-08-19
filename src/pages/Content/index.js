import { createAddRemoveButton } from "./modules/button"
import { findTable, getRows, parseRow } from "./modules/parser";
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
        // dont inject button for registrations which have already started
        if (data.registrationDate < Date.now()) {
            continue;
        }
        const cell = document.createElement("td");
        cell.appendChild(
            createAddRemoveButton(
                () => {
                    addRegistration(data);
                    timer.add(data);
                },
                () => {
                    timer.remove(data.id);
                    removeRegistration(data.id);
                }
            )
        );
        row.appendChild(cell);

    }

    // remove all running tasks before leaving page
    window.addEventListener('beforeunload', (event) => {
        var entries = performance.getEntriesByType("reload");

        if (performance.getEntriesByType("rel") === performance.navigation.TYPE_RELOAD) {
            // This is a page refresh, so we don't want to execute the code
            return;
        }
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            const data = parseRow(row);
            removeRegistration(data);
        }
    });
}
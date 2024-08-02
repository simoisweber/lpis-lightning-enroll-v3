import { createPopup, showPopup, hidePopup } from './modules/popup';
import { findTable, getForms } from "./modules/parser";

console.log('Injecting Content Script');

// find and add a popup to all anmelden buttons
const table = findTable()
if (table) {
    const forms = getForms(table)
    for (let i = 0; i < forms.length; i++) {
        const form = forms[i]
        const popup = createPopup()
        form.addEventListener("mouseenter", () => showPopup(popup, form))
        form.addEventListener("mouseleave", () => hidePopup(popup))
        popup.addEventListener("mouseenter", () => showPopup(popup, form))
        popup.addEventListener("mouseleave", () => hidePopup(popup))

    }
}


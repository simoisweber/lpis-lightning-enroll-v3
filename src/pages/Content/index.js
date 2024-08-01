import { scheduleRegistrationButton } from './modules/scheduleRegistration';
import { findTable, getForms, getButton } from "./modules/parser"

console.log('Injecting Content Script');

// find and edit all rows
const table = findTable()
if (table) {
    const forms = getForms(table)
    for (let i = 0; i < forms.length; i++) {
        const form = forms[i]
        const button = getButton(form)

        // replace button with the schedule registration button
        button.style.display = "none"
        form.append(scheduleRegistrationButton(false))

    }
}


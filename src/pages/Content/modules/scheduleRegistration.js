export const scheduleRegistrationButton = (is_active) => {
    const button = document.createElement("button")
    button.type = "button"
    button.className = "schedule-registration"
    if (is_active) {
        button.textContent = "anmelden planen"
    } else {
        button.textContent = "anmelden planen"
    }

    button.addEventListener("click", function () {
        if (button.textContent === "anmelden planen") {
            button.textContent = "abbrechen"
            unscheduleRegistration()
        } else {
            button.textContent = "anmelden planen"
            scheduleRegistration()
        }

    })
    return button
}

function scheduleRegistration() {
    console.log("Scheduling Registration")
}

function unscheduleRegistration() {
    console.log("Unscheduling Registration")
}
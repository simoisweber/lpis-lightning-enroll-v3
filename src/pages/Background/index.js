chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "addRegistration") {
        console.log("Adding registration", msg.data);
        chrome.storage.session.set({ [msg.data.id]: msg.data }).then(() => {
            sendResponse({ success: true })
        });
    } else if (msg.type === "removeRegistration") {
        console.log("Removing registration", msg.id);
        chrome.storage.session.remove(msg.id).then(() => {
            sendResponse({ success: true })
        });

    } else if (msg.type === "updateRegistrationStatus") {
        console.log("Updating registration status: ", msg.status)
        // Retrieve the existing registration
        chrome.storage.session.get(msg.id).then((result) => {
            let registration = result[msg.id];

            if (registration) {
                // Update the status
                registration.status = msg.status;

                // Save the updated registration
                chrome.storage.session.set({ [msg.id]: registration }).then(() => {
                    sendResponse({ success: true });
                });
            } else {
                // If registration not found
                sendResponse({ success: false, error: "Registration not found" });
            }
        });
        // log data from registration attempts
    } else if (msg.type === "storeRegistrationData") {
        console.log("Storing data")
        chrome.storage.local.get(["registrations"], (data) => {
            let registrations = data.registrations || [];
            registrations.push(msg.data);
            chrome.storage.local.set({ registrations });
        });
    }
    return true;
})
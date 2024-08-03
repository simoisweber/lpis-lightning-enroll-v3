chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "addRegistration") {
        console.log("Adding registration", msg.data);
        chrome.storage.session.set({ [msg.data.id]: msg.data }).then(() => {
            sendResponse({ success: true })
        });
    } else if (msg.type === "removeRegistration") {
        console.log("Removing registration", msg.data);
        chrome.storage.session.remove(msg.data.id).then(() => {
            sendResponse({ success: true })
        });
    }
    return true;
})
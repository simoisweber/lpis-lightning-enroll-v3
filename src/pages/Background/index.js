chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "addRegistration") {
        console.log("Adding registration", msg.data);
        sendResponse({ success: true })
    } else if (msg.type === "removeRegistration") {
        console.log("Removing registration", msg.data);
        sendResponse({ success: true })
    }
    return true;
})
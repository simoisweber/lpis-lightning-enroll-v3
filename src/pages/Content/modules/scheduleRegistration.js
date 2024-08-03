export const addRegistration = (data) => {
    chrome.runtime.sendMessage({
        type: "addRegistration",
        data: data
    })
}

export const removeRegistration = (data) => {
    chrome.runtime.sendMessage({
        type: "removeRegistration",
        data: data
    })
}
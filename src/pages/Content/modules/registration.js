export const addRegistration = (data) => {
    chrome.runtime.sendMessage({
        type: "addRegistration",
        data: data
    })
}

export const removeRegistration = (id) => {
    chrome.runtime.sendMessage({
        type: "removeRegistration",
        id: id
    })
}

export const updateRegistrationStatus = (id, status) => {
    chrome.runtime.sendMessage({
        type: "updateRegistrationStatus",
        id: id,
        status: status
    })

}

export const storeRegistrationData = (id, refreshRequestData, registrationRequestData) => {
    chrome.runtime.sendMessage({
        type: "storeRegistrationData",
        data: {
            id: id,
            refreshRequestData: refreshRequestData,
            registrationRequestData: registrationRequestData
        }
    })
}
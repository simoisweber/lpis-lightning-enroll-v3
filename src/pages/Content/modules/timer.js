import { createRefreshRequest, createRegistrationRequest } from "./requests";
import { registrationParser, getIdFromForm } from "./parser";
import { updateRegistrationStatus, storeRegistrationData } from "./registration";

export const refreshTimer = () => {
    let registrations = [];
    let refreshInterval;

    // Helper function to determine the next refresh interval based on the time remaining to the nearest registration
    const determineRefreshInterval = () => {
        // only works if there is at least one running registration
        const timeDifferences = registrations.map(reg => getTimeDifferenceMs(reg.registrationDate));

        // the amount of time until the registration starts
        const minTimeDiff = Math.min(...timeDifferences);
        if (minTimeDiff <= 0) {
            return 0;
        }
        return minTimeDiff;
    }

    // Function to refresh the page at the determined interval
    const planPageRefresh = () => {
        clearTimeout(refreshInterval);
        if (registrations.length == 0) {
            return;
        }
        let interval = determineRefreshInterval();
        console.log(`Refreshing the page in ${interval / 1000} seconds...`);

        // schedule the next refresh
        refreshInterval = setTimeout(() => {
            console.log("Refreshing Page")
            const request = createRefreshRequest();
            let refreshRequestData = {
                url: null,
                start: Date.now(),
                end: null,
                status: null,
                statusText: null,
                redirected: null

            }

            fetch(request)
                .then((res) => {
                    refreshRequestData.url = res.url;
                    refreshRequestData.end = Date.now();
                    refreshRequestData.status = res.status;
                    refreshRequestData.statusText = res.statusText;
                    refreshRequestData.redirected = res.redirected;

                    console.log("Refresh request took", refreshRequestData.end - refreshRequestData.start, "milliseconds")
                    return res.text();
                })
                .then((html) => {
                    // check if any registrations are open
                    const registrationIds = registrations.map(reg => reg.id);
                    if (registrationIds.length === 0) {
                        return;
                    }
                    const parser = registrationParser(
                        registrationIds,
                        (form) => {
                            const course_id = getIdFromForm(form);
                            console.log("Attempting to registrate for ", course_id);
                            const request = createRegistrationRequest(form);

                            let registrationRequestData = {
                                requestUrl: request.url,
                                responseUrl: null,
                                start: Date.now(),
                                end: null,
                                status: null,
                                statusText: null,
                                redirected: null

                            }

                            fetch(request).then((res) => {
                                registrationRequestData.responseUrl = res.url;
                                registrationRequestData.end = Date.now();
                                registrationRequestData.status = res.status;
                                registrationRequestData.statusText = res.statusText;
                                registrationRequestData.redirected = res.redirected;

                                console.log("Registration Request for course %d took %d milliseconds", course_id, registrationRequestData.end - registrationRequestData.start);
                                console.log("Total registration process for course %d took %d milliseconds", course_id, refreshRequestData.end - refreshRequestData.start);
                                // update status of task to success TODO: check if the request failed
                                updateRegistrationStatus(course_id, "success")
                                storeRegistrationData(course_id, refreshRequestData, registrationRequestData)

                            });
                            removeRegistration(course_id);
                        }

                    );
                    console.debug("Parsing Page");
                    parser.write(html);
                    parser.end();
                    planPageRefresh();
                });
        }, interval);
    };

    // Initial refresh setup. I don't think this call is necessary anymore since at this point in time registration will be empty
    // but it does not hurt either
    planPageRefresh();

    const addRegistration = (data) => {
        registrations.push(data);
        console.log("Added registration to timer:", data);
        planPageRefresh(); // Update refresh interval
    };

    const removeRegistration = (id) => {
        registrations = registrations.filter(reg => reg.id !== id);
        console.log("Removed registration from timer:", id);
        planPageRefresh(); // Update refresh interval
    };

    // Return an object with the public methods
    return {
        add: addRegistration,
        remove: removeRegistration
    };
};


// Helper function to calculate the time difference in milliseconds between now and the registration time
const getTimeDifferenceMs = (registrationDate) => {
    const now = new Date();
    const registrationTime = new Date(registrationDate);
    return registrationTime - now
};

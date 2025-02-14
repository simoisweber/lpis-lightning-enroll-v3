import { createRefreshRequest, createRegistrationRequest } from "./requests";
import { registrationParser, getIdFromForm } from "./parser";
import { updateRegistrationStatus } from "./registration";

export const refreshTimer = () => {
    let registrations = [];
    let refreshInterval;
    // used to avoid too fast refresh rates. now - since we only send one request its kind of useless but this value is also reported to the frontend so we keep it
    let latencyMs = 500;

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
            const startTimeMs = performance.now()
            fetch(request)
                .then((res) => {
                    latencyMs = performance.now() - startTimeMs  // calculate latency in Ms
                    console.log("Request took", latencyMs, "milliseconds")
                    chrome.runtime.sendMessage({
                        type: "updateLatency",
                        latencyMs: Math.round(latencyMs)
                    })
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
                            fetch(request).then((res) => {
                                console.log("Registered for course", course_id);
                                // update status of task to success TODO: check if the request failed
                                updateRegistrationStatus(course_id, "success")

                            });
                            removeRegistration(course_id);
                        }

                    );
                    console.debug("Parsing Page");
                    parser.write(html);
                    parser.end();
                    planPageRefresh();
                });
        }, Math.max(interval, latencyMs));    // dont refresh too fast
    };

    // Initial refresh setup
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

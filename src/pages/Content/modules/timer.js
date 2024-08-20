import { createRefreshRequest, createRegistrationRequest } from "./requests";
import { registrationParser, getIdFromForm } from "./parser";
import { updateRegistrationStatus } from "./registration";

export const refreshTimer = () => {
    let registrations = [];
    let refreshInterval;
    let maxLatencyMs = 0;

    // Helper function to determine the next refresh interval based on the time remaining to the nearest registration
    const determineRefreshInterval = () => {
        if (registrations.length === 0) return 5 * 60 * 1000; // No registrations, default to 5 minutes

        const timeDifferences = registrations.map(reg => getTimeDifferenceMs(reg.registrationDate));

        // the amount of time until the registration starts
        const minTimeDiff = Math.min(...timeDifferences) - maxLatencyMs / 2;
        if (minTimeDiff <= 0) {
            return 0;
        }

        // this code should work optimal for latencies below 5 seconds 
        if (minTimeDiff > 10 * 60 * 1000) {
            return 5 * 60 * 1000; // More than 10 minutes, refresh every 5 minutes
        } else if (minTimeDiff > 60 * 1000) {
            return 30 * 1000    // More than 60 seconds, refresh every 30 seconds
        } else if (minTimeDiff > 10 * 1000) {
            return 5 * 1000    // More than 10 seconds, refresh ever 5 seconds
        } else {
            return minTimeDiff    // less than 10 seconds
        }
    }

    // Function to refresh the page at the determined interval
    const planPageRefresh = () => {
        clearTimeout(refreshInterval);
        let interval = determineRefreshInterval();
        console.log(`Refreshing the page in ${interval / 1000} seconds...`);

        // schedule the next refresh
        refreshInterval = setTimeout(() => {
            console.log("Refreshing Page")
            const request = createRefreshRequest();
            const startTimeMs = performance.now()
            fetch(request)
                .then((res) => {
                    const latencyMs = performance.now() - startTimeMs  // calculate latency in Ms
                    if (latencyMs > maxLatencyMs) {
                        maxLatencyMs = latencyMs
                    }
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

                            })
                            removeRegistration(course_id);
                        }

                    );
                    console.debug("Parsing Page");
                    parser.write(html);
                    parser.end();

                });
            planPageRefresh();
        }, Math.max(interval, maxLatencyMs));    // dont refresh too fast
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

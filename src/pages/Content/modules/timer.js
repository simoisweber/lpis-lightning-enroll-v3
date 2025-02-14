import { createRefreshRequest, createRegistrationRequest } from "./requests";
import { registrationParser, getIdFromForm } from "./parser";
import { updateRegistrationStatus } from "./registration";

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
            const startTimeRefresh = performance.now()
            fetch(request)
                .then((res) => {
                    let refreshLatency = performance.now() - startTimeRefresh  // calculate latency in Ms
                    console.log("Refresh request took", refreshLatency, "milliseconds")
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
                            const startTimeRegistration = performance.now();
                            fetch(request).then((res) => {
                                let registrationLatency = performance.now() - startTimeRegistration;
                                let totalLatency = performance.now() - startTimeRefresh;
                                console.log("Registration Request for course %d took %d milliseconds", course_id, registrationLatency);
                                console.log("Total registration process for course %d took %d milliseconds", course_id, totalLatency);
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

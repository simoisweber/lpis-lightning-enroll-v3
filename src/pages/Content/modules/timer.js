import { createRefreshRequest, createRegistrationRequest } from "./requests";
import { registrationParser, getIdFromForm } from "./parser";

export const refreshTimer = () => {
    let registrations = [];
    let refreshInterval;

    // Helper function to determine the next refresh interval based on the time remaining to the nearest registration
    const determineRefreshInterval = () => {
        if (registrations.length === 0) return 5 * 60 * 1000; // No registrations, default to 5 minutes

        const timeDifferences = registrations.map(reg => getAbsTimeDifference(reg.registrationDate));

        const minTimeDiff = Math.min(...timeDifferences);

        if (minTimeDiff > 10 * 60 * 1000) {
            return Math.min(5 * 60 * 1000, minTimeDiff - 10 * 60 * 1000); // More than 10 minutes, refresh every 5 minutes
        } else if (minTimeDiff > 60 * 1000) {
            return Math.min(60 * 1000, minTimeDiff - 60 * 1000); // Less than 10 minutes, refresh every minute
        } else {
            return Math.min(5 * 1000, minTimeDiff); // Less than 1 minute, refresh every 5 seconds
        }
    };

    // Function to refresh the page at the determined interval
    const planPageRefresh = () => {
        clearTimeout(refreshInterval);
        const interval = determineRefreshInterval();
        console.log(`Refreshing the page in ${interval / 1000} seconds...`);
        refreshInterval = setTimeout(() => {
            console.log("Refreshing Page")
            const request = createRefreshRequest();
            fetch(request)
                .then((res) => {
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
                            for (const [key, value] of Object.entries(form.data)) {
                                console.debug(`${key}: ${value}`);
                            }
                            const course_id = getIdFromForm(form);
                            console.log("Attempting to registrate for ", course_id);
                            const request = createRegistrationRequest(form);
                            fetch(request).then((res) => {
                                console.log("Registered for course", course_id);
                                // update status of task to success TODO: check if the request failed

                                removeRegistration(course_id)

                            }
                            )
                        }

                    );
                    console.debug("Parsing Page");
                    parser.write(html);
                    parser.end();

                });
            planPageRefresh();
        }, interval);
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
const getAbsTimeDifference = (registrationDate) => {
    const now = new Date();
    const registrationTime = new Date(registrationDate);
    return Math.abs(registrationTime - now);
};

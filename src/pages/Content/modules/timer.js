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
    const refreshPage = () => {
        clearTimeout(refreshInterval);
        const interval = determineRefreshInterval();
        console.log(`Refreshing the page in ${interval / 1000} seconds...`);
        refreshInterval = setTimeout(() => {
            console.log("Refreshing Page")   // todo: replace with custom refresh call
            // todo: check for each running registration (starting with the next if the registration has opened)
            refreshPage();
        }, interval);
    };

    // Initial refresh setup
    refreshPage();

    const addRegistration = (data) => {
        registrations.push(data);
        console.log("Added registration to timer:", data);
        refreshPage(); // Update refresh interval
    };

    const removeRegistration = (data) => {
        registrations = registrations.filter(reg => reg.id !== data.id);
        console.log("Removed registration from timer:", data);
        refreshPage(); // Update refresh interval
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

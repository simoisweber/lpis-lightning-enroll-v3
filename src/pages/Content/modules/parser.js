const htmlparser2 = require('htmlparser2');

export const registrationParser = (registrationIds, onOpenRegistration) => {
    let currentForm = null;

    return new htmlparser2.Parser({
        onopentag(tagname, attributes) {
            if (tagname === "form" && attributes.action === "SPAN") {
                // parse form and trigger onOpenRegistration
                currentForm = {
                    action: attributes.action,
                    data: []
                }
            } else if (tagname === "input" && currentForm) {
                // means that this registration was not open
                if (attributes.name === "DISABLED") {
                    currentForm = null;
                    console.debug("Registration is not open");
                } else if (attributes.name === "VID" && !registrationIds.includes(attributes.value)) {
                    console.debug("Not registrating for ", attributes.value)
                } else {
                    console.debug("Adding ", attributes.name, attributes.value);
                    currentForm.data.push({
                        name: attributes.name,
                        value: attributes.value
                    })
                }
            }
        },
        onclosetag(tagname) {
            if (tagname === "form" && currentForm) {
                // construct a form object
                const formData = new FormData();
                currentForm.data.forEach(function (item) {
                    formData.append(item.name, item.value);
                });
                onOpenRegistration({ action: currentForm.action, data: formData });

                currentForm = null;
            }
        }
    }, { decodeEntities: true });

}

export const getIdFromForm = (form) => {
    return form.data.get("VID");
}

export const findTable = () => {
    return document.querySelector('table.b3k-data');
}

export const getForms = (table) => {
    const rows = table.querySelectorAll('tbody tr form[action="SPAN"]');
    return rows
}

export const getRows = (table) => {
    const rows = table.querySelectorAll('tbody tr');
    return rows
}

export const getButton = (form) => {
    return form.querySelector("input[type=submit]")
}

export const parseRow = (row) => {
    // Extract the ID from the anchor tag
    const idElement = row.querySelector('td.ver_id a');
    const id = idElement ? idElement.textContent.trim() : null;

    // Extract the tutors
    const tutorElement = row.querySelector('td.ver_title div');
    const tutors = tutorElement ? tutorElement.textContent.trim() : null;

    // Extract the subject
    const subjectElement = row.querySelector('td.ver_title span');
    const subject = subjectElement ? subjectElement.textContent.trim() : null;

    // Extract the registration date
    const registrationDateElement = row.querySelector('td.action .timestamp span');
    const registrationDate = registrationDateElement ? convertTimestampToDate(registrationDateElement.textContent.trim()) : null;

    return {
        id,
        tutors,
        subject,
        registrationDate
    };
}

function convertTimestampToDate(timestamp) {
    // Regex pattern to match the date and time format in the timestamp
    const regexPattern = /ab (\d{2}\.\d{2}\.\d{4}) (\d{2}:\d{2})/;
    const match = timestamp.match(regexPattern);
    if (match) {
        const [, date, time] = match;
        const [day, month, year] = date.split('.').map(Number);
        const [hours, minutes] = time.split(':').map(Number);
        return new Date(year, month - 1, day, hours, minutes);
    } else {
        return null;
    }
}
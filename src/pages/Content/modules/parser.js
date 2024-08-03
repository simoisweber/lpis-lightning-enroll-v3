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
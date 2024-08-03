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
    return {};
}
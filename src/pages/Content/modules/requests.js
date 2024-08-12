export const createRefreshRequest = () => {
    // todo: check if requests can be sped up by adding a priority field
    return new Request(window.location.href);
}

export const createRegistrationRequest = (form) => {
    const url = form.action;
    const formData = new FormData(form.data);
    return new Request(url, { "method": "POST", "body": formData });

}
export const createRefreshRequest = () => {
    // todo: check if requests can be sped up by adding a priority field
    return new Request(window.location.href);
}

export const createRegistrationRequest = (form) => {
    return new Request(form.action, { "method": "POST", "body": form.data });

}
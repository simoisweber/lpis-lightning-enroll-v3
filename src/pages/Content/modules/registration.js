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
                } else if (attributes.name === "VID") {
                    const vid = attributes.value;
                    if (!registrationIds.includes(vid)) {
                        currentForm = null;
                        console.debug("Not registrating for ", vid)
                    }
                    // check if vid is in registrationIds
                } else {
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
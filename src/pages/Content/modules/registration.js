const htmlparser2 = require('htmlparser2');

export const registrationParser = (html, registrationIds, onOpenRegistration) => {
    let currentForm = null;

    new htmlparser2.Parser({
        html,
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
                // Make a deep copy of the form object to pass to the callback
                const formCopy = {
                    action: currentForm.action,
                    data: currentForm.data.map(input => ({ ...input }))
                };
                onOpenRegistration(formCopy);

                currentForm = null;
            }
        }
    }, { decodeEntities: true })
}
export const createAddRemoveButton = (add, remove) => {
    // Create button element
    const button = document.createElement('button');
    button.className = 'icon-button';
    button.title = 'Anmeldung planen';

    // Create image element
    const img = document.createElement('img');
    img.src = chrome.runtime.getURL("add-32.png");
    img.alt = 'Add icon';
    img.width = 32;
    img.height = 32;

    // Append image to button
    button.appendChild(img);

    // Toggle state
    let isToggled = false;

    // Handle button click
    button.addEventListener('click', () => {
        const confirmMessage = isToggled
            ? 'Möchten Sie die automatische Anmeldung mit LPIS Lightning Enroll wirklich abbrechen?'
            : 'Anmeldung mit LPIS Lightning Enroll planen?';

        if (confirm(confirmMessage)) {   // global browser function to get the return value of the popup
            isToggled = !isToggled;
            if (isToggled) {
                img.src = chrome.runtime.getURL("remove-32.png");
                img.alt = 'Remove icon';
                button.title = 'Anmeldung entfernen';
                add()
            } else {
                img.src = chrome.runtime.getURL("add-32.png");
                img.alt = 'Add icon';
                button.title = 'Anmeldung planen';
                remove()
            }
        }
    });
    return button;
}

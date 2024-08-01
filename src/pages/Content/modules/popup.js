import popupHtml from '../popup.html'
import img from '../../../assets/img/logo.svg'

export const showPopup = (popup, element) => {
    const rect = element.getBoundingClientRect();
    popup.style.display = 'block';
    popup.style.top = `${rect.top + element.offsetHeight / 2 + window.scrollY - popup.offsetHeight / 4}px`; // Position next to the button
    popup.style.left = `${rect.right + window.scrollX}px`;
}

export const hidePopup = (popup) => {
    popup.style.display = 'none';
}

export const createPopup = () => {
    const popup = document.createElement('div');
    popup.className = "popup"
    popup.innerHTML = popupHtml;
    const iconContainer = popup.querySelector('#icon-container');
    iconContainer.append(createIcon())
    document.body.appendChild(popup);
    return popup;
};

const createIcon = () => {
    const icon = document.createElement('img');
    icon.src = img;
    return icon;
}

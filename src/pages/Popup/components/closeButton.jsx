import React from 'react';

const CloseButton = ({ width, height }) => {
    const handleClose = () => {
        window.close(); // This will close the Chrome extension popup
    };

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            height={height}
            viewBox="0 -960 960 960"
            width={width}
            fill="black"
            onClick={handleClose} // Attach the click event handler
            style={{ cursor: 'pointer' }} // Add a pointer cursor to indicate it's clickable
        >
            <path d="M256-213.85 213.85-256l224-224-224-224L256-746.15l224 224 224-224L746.15-704l-224 224 224 224L704-213.85l-224-224-224 224Z" />
        </svg>
    );
};

export default CloseButton;

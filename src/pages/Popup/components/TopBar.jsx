import React from 'react';
import './TopBar.css';
import icon from '../../../assets/img/icon-32.png';
import CloseButton from './closeButton';

const TopBar = () => {
    return (
        <div className="top-bar">
            <div className="container">
                <img src={icon} alt='Icon'></img>
                <h3>LPIS Lightning Enroll</h3>
            </div>
            <CloseButton width={"24px"} height={"24px"}></CloseButton>
        </div>
    );
}

export default TopBar;
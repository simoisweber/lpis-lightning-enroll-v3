import React from 'react';
import './TopBar.css';
import icon from '../../../assets/img/icon-32.png';

const TopBar = () => {
    return (
        <div className="top-bar">
            <div className="container">
                <img src={icon} alt='Icon'></img>
                <h3>Anmeldungen</h3>
            </div>
            <div className="settings">⚙️</div>
        </div>
    );
}

export default TopBar;
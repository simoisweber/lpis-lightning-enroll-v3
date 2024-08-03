import React from 'react';
import './Task.css';

const Task = ({ name, subject }) => {
    return (
        <div className="task">
            <div className='task-description'>
                <div className="task-name">{name}</div>
                <div className='task-subject'>{subject}</div>
            </div>
            <div className="task-timer">00:00:00</div>
        </div>
    );
}

export default Task;
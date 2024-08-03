import React, { useState, useEffect } from 'react';
import './Task.css';

const Task = ({ name, subject, start }) => {
    const [timeRemaining, setTimeRemaining] = useState('');
    const [isWarning, setIsWarning] = useState(false);

    useEffect(() => {
        const calculateTimeRemaining = () => {
            const now = new Date();
            const startTime = new Date(start);
            const difference = startTime - now;

            if (difference > 0) {
                const hours = Math.floor(difference / (1000 * 60 * 60));
                const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((difference % (1000 * 60)) / 1000);

                const formattedTime = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
                setTimeRemaining(formattedTime);

                // Set warning state if 30 seconds or less remain
                setIsWarning(difference <= 30000);
            } else {
                setTimeRemaining('00:00:00');
                setIsWarning(false);
            }
        };

        calculateTimeRemaining();
        const interval = setInterval(calculateTimeRemaining, 1000);

        return () => clearInterval(interval);
    }, [start]);

    return (
        <div className="task">
            <div className='task-description'>
                <div className="task-name">{name}</div>
                <div className='task-subject'>{subject}</div>
            </div>
            <div className={`task-timer ${isWarning ? 'warning' : ''}`}>{timeRemaining}</div>
        </div>
    );
}

export default Task;

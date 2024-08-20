import React from 'react';
import Task from './Task';
import './TaskList.css';

const TaskList = ({ tasks }) => {
    if (tasks.length > 0) {
        return (
            <div className="task-list">
                {
                    tasks.map(task => (
                        <Task id={task.id} tutors={task.tutors} subject={task.subject} registrationDate={task.registrationDate} status={task.status} />
                    ))
                }
            </div>
        );
    } else {
        return (
            <div className='task-list-empty'>
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#B7B7B7"><path d="M180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-60h65v60h340v-60h65v60h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Z" /></svg>
                </div>
                <p style={{ "color": "#B7B7B7" }}>Keine Anmeldungen geplant.</p>
            </div>
        )
    }
}

export default TaskList;

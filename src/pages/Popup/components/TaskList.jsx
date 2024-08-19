import React from 'react';
import Task from './Task';
import './TaskList.css';

const TaskList = ({ tasks }) => {
    return (
        <div className="task-list">
            {tasks.map(task => (
                <Task id={task.id} tutors={task.tutors} subject={task.subject} registrationDate={task.registrationDate} status={task.status} />
            ))}
        </div>
    );
}

export default TaskList;

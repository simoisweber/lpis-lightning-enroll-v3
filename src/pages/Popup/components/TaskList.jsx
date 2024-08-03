import React from 'react';
import Task from './Task';
import './TaskList.css';

const tasks = [
    { id: 1, name: 'TAdriouich J. · Baumgartner M', subject: "Jahresabschluss und Unternehmensberichte" },
    { id: 2, name: 'Task 2' },
    { id: 3, name: 'Task 3' }
];

const TaskList = () => {
    return (
        <div className="task-list">
            {tasks.map(task => (
                <Task key={task.id} name={task.name} subject={task.subject} />
            ))}
        </div>
    );
}

export default TaskList;

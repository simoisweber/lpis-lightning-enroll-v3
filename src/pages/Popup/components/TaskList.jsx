import React from 'react';
import Task from './Task';
import './TaskList.css';

const tasks = [
    { id: 1, name: 'TAdriouich J. · Baumgartner M', subject: "Jahresabschluss und Unternehmensberichte", start: new Date(2024, 7, 3, 13, 8) },
    { id: 2, name: 'Aflenzer B. · Kral C.', subject: "Jahresabschluss und Unternehmensberichte", start: new Date(2024, 7, 3, 15) },
    { id: 3, name: 'Höfler B', subject: "Jahresabschluss und Unternehmensberichte", start: new Date(2024, 7, 3, 15) }
];

const TaskList = () => {
    return (
        <div className="task-list">
            {tasks.map(task => (
                <Task key={task.id} name={task.name} subject={task.subject} start={task.start} />
            ))}
        </div>
    );
}

export default TaskList;

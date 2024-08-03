import React, { useState, useEffect } from 'react';
import TopBar from './components/TopBar';
import TaskList from './components/TaskList';
import './Popup.css';

const Popup = () => {
  // State to store tasks
  const [tasks, setTasks] = useState([]);

  // useEffect to fetch tasks from chrome.storage.session
  useEffect(() => {
    const fetchTasks = async () => {
      // Fetch data from chrome.storage.session
      const result = await new Promise((resolve) => {
        chrome.storage.session.get(null, resolve); // Get all items
      });

      // Assuming the result contains the tasks directly
      const taskArray = Object.values(result); // Extract values from the result object
      setTasks(taskArray || []);
    };

    fetchTasks();
  }, []); // Empty dependency array means this effect runs once on mount

  return (
    <div className="App">
      <TopBar />
      <TaskList tasks={tasks} />
    </div>
  );
};

export default Popup;

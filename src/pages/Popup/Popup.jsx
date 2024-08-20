import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import Stats from './components/Stats';
import './Popup.css';
import TopBar from './components/TopBar';
import Section from './components/Section';

const Popup = () => {
  // State to store tasks and latency
  const [tasks, setTasks] = useState([]);
  const [latency, setLatency] = useState(null);

  // Function to fetch tasks and latency from chrome.storage.session
  const fetchTasks = async () => {
    const result = await new Promise((resolve) => {
      chrome.storage.session.get(null, resolve); // Get all items
    });

    let latencyMs = null;
    if (result["latencyMs"]) {
      latencyMs = result["latencyMs"];
      delete result["latencyMs"];
    }
    setLatency(latencyMs);

    const taskArray = Object.values(result); // Extract values from the result object
    setTasks(taskArray || []);
  };

  // Initial fetch of tasks and latency
  useEffect(() => {
    fetchTasks();

    // Set up a listener for changes in chrome.storage.session
    const handleStorageChange = (changes, areaName) => {
      if (areaName === 'session') {
        // Fetch updated tasks and latency when storage changes
        fetchTasks();
      }
    };

    // Add the listener
    chrome.storage.onChanged.addListener(handleStorageChange);

    // Cleanup listener when component unmounts
    return () => {
      chrome.storage.onChanged.removeListener(handleStorageChange);
    };
  }, []); // Empty dependency array ensures this effect runs once on mount

  return (
    <div className="App">
      <TopBar />
      <Section title={"Performance"}>
        <Stats latency={latency} />
      </Section>
      <Section title={"Anmeldungen"}>
        <TaskList tasks={tasks} />
      </Section>
    </div>
  );
};

export default Popup;

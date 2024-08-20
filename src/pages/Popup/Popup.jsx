import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import Stats from './components/Stats';
import './Popup.css';
import TopBar from './components/TopBar';
import Section from './components/Section';

const Popup = () => {
  // State to store tasks
  const [tasks, setTasks] = useState([]);
  const [latency, setLatency] = useState([])

  // useEffect to fetch tasks from chrome.storage.session
  useEffect(() => {
    const fetchTasks = async () => {
      // Fetch data from chrome.storage.session
      const result = await new Promise((resolve) => {
        chrome.storage.session.get(null, resolve); // Get all items
      });

      var latencyMs = null
      if (result["latencyMs"]) {
        latencyMs = result["latencyMs"];
        delete result["latencyMs"]
      }
      setLatency(latencyMs);

      const taskArray = Object.values(result); // Extract values from the result object
      setTasks(taskArray || []);
    };

    fetchTasks();
  }, []); // Empty dependency array means this effect runs once on mount

  return (
    <div className="App">
      <TopBar></TopBar>
      <Section title={"Performance"}>
        <Stats latency={latency}></Stats>
      </Section>
      <Section title={"Anmeldungen"}>
        <TaskList tasks={tasks} />
      </Section>
    </div>
  );
};

export default Popup;

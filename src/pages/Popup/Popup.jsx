import React from 'react';
import TopBar from './components/TopBar';
import TaskList from './components/TaskList';
import './Popup.css';

const Popup = () => {
  return (
    <div className="App">
      <TopBar></TopBar>
      <TaskList></TaskList>
    </div>
  );
};

export default Popup;

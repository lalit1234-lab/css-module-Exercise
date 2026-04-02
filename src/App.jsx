import React from 'react';
import Card from './components/Card/Card';
import ThemeButton from './components/ThemeButton/ThemeButton';
import './App.css';

function App() {
  return (
    <div className="appContainer">
      <h1 className="heading">React UI Setup</h1>
      <Card />
      <ThemeButton />
    </div>
  );
}

export default App;

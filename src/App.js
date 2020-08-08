import React from 'react';
import Sidebar from './Sidebar';
import { Map } from './Map';
import './Sidebar.scss';
import './App.css';

function App() {
  return (
    <div className="App">
      <Sidebar />
      <Map />
    </div>
  );
}

export default App;
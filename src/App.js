import React from 'react';
import Sidebar from './Sidebar';
import { Map } from './Map';
import './Sidebar.scss';
import './App.scss';

//current date
const today = new Date();
const year = today.getFullYear();

function App() {
  return (   
    <div className="App">
      <Sidebar />
      <Map />
      <footer>
        <div className="copyright">
          Copyright &copy; { year } <a href="http://www.horchataclub.com" target="_blank" rel="noopener noreferrer">Horchata Club</a> | <a href="/">Contribute</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
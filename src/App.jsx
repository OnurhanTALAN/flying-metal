import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Import pages
import MainPage from './pages/MainPage/MainPage';
import ControlSurfaces from './pages/ControlSurfaces';
import AircraftInfo from './pages/AircraftInfo';
import About from './pages/About';
import References from './pages/References';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/control-surfaces" element={<ControlSurfaces />} />
        <Route path="/aircraft-info" element={<AircraftInfo />} />
        <Route path="/about" element={<About />} />
        <Route path="/references" element={<References />} />
      </Routes>
    </Router>
  );
}

export default App;

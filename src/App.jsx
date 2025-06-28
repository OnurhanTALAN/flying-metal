import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Import pages
import MainPage from './pages/MainPage/MainPage';
import ControlSurfaces from './pages/ControlSurfaces/ControlSurfaces';
import AircraftInfo from './pages/AircraftInfo/AircraftInfo';
import About from './pages/About/About';
import References from './pages/References/References';
import SurfaceInfoWrapper from './pages/SurfaceInfoWrapper/SurfaceInfoWrapper';
import PopupCem from './components/common/PopupCem/PopupCem';

function App() {
  return (
    <>
    {/* <PopupCem /> */}
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/control-surfaces" element={<ControlSurfaces />} />
        <Route path="/aircraft-info" element={<AircraftInfo />} />
        <Route path="/about" element={<About />} />
        <Route path="/references" element={<References />} />
        <Route 
          path="/surface-info/:surface"
          element={<SurfaceInfoWrapper />}
        />
      </Routes>
    </Router>
    </>
  );
}

export default App;

import React from 'react';
import Header from '../../components/common/Header/Header';
import { controlSurfaces } from '../../utils/controlSurfaces';
import planeSideImage from '../../assets/images/plane-side.png';
import './ControlSurfaces.css';
import { Link } from 'react-router-dom';

const ControlSurfaces = () => {
  return (
    <div className="page-container">
      <Header />
      <div className="control-surfaces-page">
        <div className="landing-section">
          <div className="landing-content">
            <h1>Aircraft Control Surfaces</h1>
            <p>Explore the essential control surfaces that enable precise aircraft maneuvering and flight control.</p>
          </div>
          <div className="plane-image-container">
            <img 
              src={planeSideImage} 
              alt="Aircraft Side View" 
              className="plane-side-image"
            />
          </div>
        </div>
        
        <div className="control-surfaces-list">
          <h2>Control Surfaces</h2>
          <div className="surfaces-grid">
            {controlSurfaces.map((surface, index) => (
              <Link to={`/surface-info/${surface.title}`} key={index} className="surface-card">
                <h3>{surface.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlSurfaces; 
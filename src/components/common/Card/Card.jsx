import React from 'react';
import './Card.css';

const Card = ({ title, text, position = 'left' }) => {
  return (
    <div className={`card card--${position}`}>
      <div className="card-container">
        <div className="card-content">
          <h2 className="card-title">{title}</h2>
          <p className="card-text">{text}</p>
        </div>
      </div>
    </div>
  );
};

export default Card; 
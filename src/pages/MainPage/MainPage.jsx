import React from 'react';
import ImageSequenceBackground from '../../components/common/ImageSequenceBackground/ImageSequenceBackground';
import HeroSection from '../../components/common/HeroSection/HeroSection';
import Header from '../../components/common/Header/Header';
import Card from '../../components/common/Card/Card';
import { cardData } from '../../utils/cardData';
import './MainPage.css';

const MainPage = () => {
  return (
    <>
      <Header />
      <ImageSequenceBackground>
        <HeroSection />
        <div className="cards-section">
          {cardData.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              text={card.text}
              position={card.position}
            />
          ))}
        </div>
      </ImageSequenceBackground>
    </>
  );
};

export default MainPage; 
import React from 'react';
import Header from '../../components/common/Header/Header';
import InfoCardGrid from '../../components/common/InfoCardGrid/InfoCardGrid';
import './AircraftInfo.css';
import MainInfo from '../../components/common/MainInfo/MainInfo';
import { mainInfo, generalOverviewCards, aircraftStructureCards, performanceData, controlSurfaces, additionalInfo } from '../../utils/aircraftInfo';

const AircraftInfo = () => {
  return (
    <div className="aircraft-info-page">
      <Header />
      <div>
        {/* Hero Section */}
        <MainInfo
          title={mainInfo.title}
          subtitle={mainInfo.subtitle}
          description={mainInfo.description}
        />

        <div className="content-sections-grid">
          {/* General Overview */}
          <InfoCardGrid
            title={generalOverviewCards.title}
            cards={generalOverviewCards.cards}
          />

          {/* Aircraft Structure */}
          <InfoCardGrid 
            title={aircraftStructureCards.title}
            cards={aircraftStructureCards.cards} 
            gridType="three-column"
          />

          {/* Control Surfaces */}
          <InfoCardGrid
            title={controlSurfaces.title}
            description={controlSurfaces.description}
            cards={controlSurfaces.cards}
            isLink={controlSurfaces.isLink}
          />

          {/* Performance Table */}
          <div className="content-section">
            <h2>{performanceData.title}</h2>
            <div className="performance-table">
              {performanceData.items.map((item, index) => (
                <div key={index} className="performance-row">
                  <div className="parameter">{item.parameter}</div>
                  <div className="value">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="additional-info-wrapper">
          <InfoCardGrid
            title={additionalInfo.title}
            cards={additionalInfo.cards}
            gridType="three-column"
          />
        </div>
      </div>
    </div>
  );
};

export default AircraftInfo; 
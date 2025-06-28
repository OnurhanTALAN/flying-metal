import React from 'react';
import Header from '../../components/common/Header/Header';
import './About.css';
import InfoCardGrid from '../../components/common/InfoCardGrid/InfoCardGrid';
import MainInfo from '../../components/common/MainInfo/MainInfo';
import List from '../../components/common/List/List';

import { mainInfo, audienceCards, developmentCards, projectGoals, educationalApproach, missionStatement } from '../../utils/aboutPage';

const About = () => {
  return (
    <div className="about-page">
      <Header />
      <div>
        {/* Hero Section */}
        <MainInfo
          title={mainInfo.title}
          subtitle={mainInfo.subtitle}
          description={mainInfo.description}
        />

        <div className="content-sections-grid">
          {/* Project Goals */}
          <List title={projectGoals.title} items={projectGoals.items} />

          {/* Educational Approach */}
          <List title={educationalApproach.title} items={educationalApproach.items} />

          {/* Target Audience */}
          <InfoCardGrid title="Target Audience" cards={audienceCards} />
          {/* Development Process */}
          <InfoCardGrid title="Development Process" cards={developmentCards} />
        </div>

        {/* Mission Statement - Full Width */}
        <div className="content-section mission-section">
          <h2>{missionStatement.title}</h2>
          <div className="mission-content">
            <p>
              {missionStatement.description}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About; 
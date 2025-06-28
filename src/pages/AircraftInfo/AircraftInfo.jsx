import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import './AircraftInfo.css';

const AircraftInfo = () => {
  const performanceData = [
    { parameter: "Max Takeoff Weight", value: "79,000 kg (174,200 lbs)" },
    { parameter: "Service Ceiling", value: "12,500 m (41,000 ft)" },
    { parameter: "Takeoff Distance", value: "~2,600 m (8,500 ft)" },
    { parameter: "Landing Distance", value: "~1,500 m (4,920 ft)" },
    { parameter: "Typical Fuel Capacity", value: "26,020 liters (6,870 US gal)" }
  ];

  const controlSurfaces = [
    { name: "Ailerons", function: "Control roll (banking left/right)", link: "aileron" },
    { name: "Elevator", function: "Controls pitch (nose up/down)", link: "elevator" },
    { name: "Rudder", function: "Controls yaw (nose left/right)", link: "rudder" },
    { name: "Spoilers", function: "Reduce lift and assist braking", link: "spoiler" },
    { name: "Flaps", function: "Increase lift during takeoff and landing", link: "inboard-flap" },
    { name: "Slats", function: "Extend the wing's leading edge for extra lift at low speeds", link: "slat" }
  ];

  return (
    <div>
      <Header />
      <div className="aircraft-info-page">
        
        {/* Hero Section */}
        <div className="aircraft-hero">
          <div className="aircraft-hero-content">
            <h1 className="aircraft-title">Boeing 737-800</h1>
            <p className="aircraft-subtitle">Aircraft Information</p>
            <p className="aircraft-description">
              The Boeing 737-800 is a narrow-body, twin-engine jet airliner developed by Boeing Commercial Airplanes. 
              It is one of the most popular commercial aircraft in the world, widely used for short to medium-haul flights. 
              Known for its reliability, fuel efficiency, and strong safety record, the 737-800 forms the backbone of many airline fleets.
            </p>
          </div>
        </div>

        <div className="content-sections-grid">
          {/* General Overview */}
          <div className="content-section">
            <h2>General Overview</h2>
            <div className="info-grid">
              <div className="info-card">
                <h3>Manufacturer</h3>
                <p>Boeing Commercial Airplanes</p>
              </div>
              <div className="info-card">
                <h3>First Flight</h3>
                <p>July 31, 1997</p>
              </div>
              <div className="info-card">
                <h3>Maximum Seating</h3>
                <p>189 passengers</p>
              </div>
              <div className="info-card">
                <h3>Cruise Speed</h3>
                <p>Mach 0.785 (~839 km/h or 521 mph)</p>
              </div>
              <div className="info-card">
                <h3>Range</h3>
                <p>Approximately 5,500 km (3,400 miles)</p>
              </div>
              <div className="info-card">
                <h3>Dimensions</h3>
                <p>Wingspan: 35.8m | Length: 39.5m</p>
              </div>
            </div>
          </div>

          {/* Aircraft Structure */}
          <div className="content-section">
            <h2>Aircraft Structure</h2>
            <div className="structure-info">
              <div className="info-card">
                <h3>Fuselage</h3>
                <p>Cylindrical body that houses passengers, cargo, and systems.</p>
              </div>
              <div className="info-card">
                <h3>Wings</h3>
                <p>Generate lift and house fuel tanks and engines.</p>
              </div>
              <div className="info-card">
                <h3>Empennage (tail)</h3>
                <p>Provides stability and includes the horizontal stabilizer, vertical stabilizer, rudder, and elevator.</p>
              </div>
              <div className="info-card">
                <h3>Landing Gear</h3>
                <p>Retractable wheels used for takeoff, landing, and taxiing.</p>
              </div>
              <div className="info-card">
                <h3>Engine Pylons</h3>
                <p>Structural mounts that attach engines to the wings and transfer engine loads to the airframe.</p>
              </div>
              <div className="info-card">
                <h3>Cockpit</h3>
                <p>Forward section of the fuselage containing flight controls, instruments, and pilot stations.</p>
              </div>
            </div>
          </div>

          {/* Control Surfaces */}
          <div className="content-section">
            <h2>Control Surfaces</h2>
            <div className="control-surfaces-content">
              <p className="section-description">
                The Boeing 737-800 is equipped with six primary control surfaces that are vital for maneuvering the aircraft safely throughout the different phases of flight.
              </p>
              <div className="control-surfaces-grid">
                {controlSurfaces.map((surface, index) => (
                  <Link 
                    key={index} 
                    to={`/surface-info/${surface.link}`}
                    className="control-surface-card"
                  >
                    <h4>{surface.name}</h4>
                    <p>{surface.function}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="content-section">
            <h2>Performance Metrics</h2>
            <div className="performance-table">
              {performanceData.map((item, index) => (
                <div key={index} className="performance-row">
                  <div className="parameter">{item.parameter}</div>
                  <div className="value">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Information - Full Width */}
        <div className="content-section additional-info-section">
          <h2>Additional Information</h2>
          <div className="additional-info-grid">
            <div className="info-section">
              <h3>Materials and Design</h3>
              <p>
                The fuselage is primarily made from aluminum alloys, combining lightweight properties with high strength. 
                Critical structural components such as the wings, spars, and engine pylons are built to withstand high 
                aerodynamic and gravitational loads. Advanced composites are used in specific areas to reduce weight and improve performance.
              </p>
            </div>
            <div className="info-section">
              <h3>Flight Control Systems</h3>
              <p>
                The 737-800 uses conventional mechanical control systems with hydraulic assistance. Unlike newer "fly-by-wire" systems, 
                it relies on physical linkages and cables for most primary controls. This makes it mechanically simple, reliable, 
                and easier to maintain in remote or low-resource environments.
              </p>
            </div>
            <div className="info-section">
              <h3>Powerplant</h3>
              <p>
                The aircraft is powered by two CFM56-7B high-bypass turbofan engines, developed by CFM International. 
                These engines are known for their reliability, quiet operation, and excellent fuel economy. 
                Each engine provides around 27,000 pounds of thrust, supporting both takeoff performance and cruise efficiency.
              </p>
            </div>
            <div className="info-section">
              <h3>Common Uses</h3>
              <p>
                The 737-800 is commonly used for domestic airline service, short-haul international routes, charter and corporate use, 
                and cargo conversions (BCF – Boeing Converted Freighter). Many airlines, including Ryanair, Turkish Airlines, 
                and Southwest, rely heavily on the 737-800 for their daily operations.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AircraftInfo; 
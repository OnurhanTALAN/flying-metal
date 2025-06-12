import Header from "../../components/common/Header/Header";
import { useState } from "react";
import "./SurfaceInfo.css";

const SurfaceInfo = ({surface}) => {
    const [currentDegree, setCurrentDegree] = useState(0);

    const handleDegreeChange = (degree) => {
        setCurrentDegree(degree);
    }
    
    return (
        <div className="page-container">
            <Header />
            <div className="surface-degree-container">
                <nav className="surface-degree-nav">
                    {surface.degrees.map((degree, index) => (
                        <button key={index} className={`surface-degree-nav-button ${currentDegree === index ? "active" : ""}`} onClick={() => handleDegreeChange(index)}>
                            {degree.degree}°
                        </button>
                    ))}
                </nav>
            </div>
            <div className="surface-info-container">
                <div className="surface-info-media-container">
                    {surface.degrees[currentDegree].video
                        ? <video src={surface.degrees[currentDegree].media} autoPlay loop muted className="surface-info-media" />
                        : <img src={surface.degrees[currentDegree].media} alt={`${surface.title} at ${surface.degrees[currentDegree].degree}°`} className="surface-info-media" />
                    }
                </div>
                <div className="surface-degree-info-container">
                    <h1>{surface.title.charAt(0).toUpperCase() + surface.title.slice(1)} at {surface.degrees[currentDegree].degree}°</h1>
                    <p>{surface.degrees[currentDegree].description}</p>
                </div>
            </div>
        </div>
    );
}
export default SurfaceInfo;
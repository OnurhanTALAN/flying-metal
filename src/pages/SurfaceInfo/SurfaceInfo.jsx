import Header from "../../components/common/Header/Header";
import { useState, useEffect, useRef } from "react";
import "./SurfaceInfo.css";

const SurfaceInfo = ({surface}) => {
    const [currentDegreeIndex, setCurrentDegreeIndex] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [currentMedia, setCurrentMedia] = useState(null);
    const [mediaKey, setMediaKey] = useState(0);
    const videoRef = useRef(null);

    useEffect(() => {
        if (surface?.generalInfo?.media) {
            setCurrentMedia(surface.generalInfo.media);
            setIsLoading(true);
            setMediaKey(prev => prev + 1);
        }
    }, [surface]);

    const handleVideoLoad = () => {
        setIsLoading(false);
    };

    const handleVideoError = () => {
        setIsLoading(false);
        console.error('Video failed to load');
    };

    const handleDegreeChange = (index) => {
        setCurrentDegreeIndex(index);
        setIsLoading(true);
        setMediaKey(prev => prev + 1);
        
        if (index !== null) {
            setCurrentMedia(surface.degrees[index].media);
        } else {
            setCurrentMedia(surface.generalInfo.media);
        }
    }
    
    return (
        <div className="page-container">
            <Header />
            <div className="content-wrapper">
                <div className="surface-info-container">
                    <div className="surface-info-grid">
                        <div className={`surface-info-media-container ${isLoading ? 'loading' : ''}`}>
                            {isLoading && (
                                <div className="loading-overlay">
                                    <div className="loading-spinner"></div>
                                    <p>Loading {(currentMedia && currentMedia.includes(".mp4")) ? "video" : "image"}...</p>
                                </div>
                            )}
                            {currentMedia && currentMedia.includes(".mp4") ? (
                                <video 
                                    key={mediaKey}
                                    ref={videoRef}
                                    src={currentMedia} 
                                    autoPlay 
                                    loop 
                                    muted 
                                    className="surface-info-media"
                                    onLoadedData={handleVideoLoad}
                                    onError={handleVideoError}
                                    preload="auto"
                                />
                            ) : (
                                <img 
                                    key={mediaKey}
                                    src={currentMedia} 
                                    alt={surface.title} 
                                    className="surface-info-media"
                                    onLoad={handleVideoLoad}
                                    onError={handleVideoError}
                                />
                            )}
                        </div>

                        <div className="surface-general-info-container">
                            <h1>{surface.title.charAt(0).toUpperCase() + surface.title.slice(1)}</h1>
                            <p>{surface.generalInfo.description}</p>
                        </div>

                        {surface?.degrees?.length > 0 && (
                            <div className="surface-degree-nav-container">
                                <nav className="surface-degree-nav">
                                    <button className={`surface-degree-nav-button ${currentDegreeIndex === null ? "active" : ""}`} onClick={() => handleDegreeChange(null)}>0°</button>
                                    {surface?.degrees?.map((degree, index) => (
                                        <button key={index} className={`surface-degree-nav-button ${currentDegreeIndex === index ? "active" : ""}`} onClick={() => handleDegreeChange(index)}>
                                            {degree.degree}°
                                        </button>
                                    ))}
                                </nav>
                            </div>
                        )}

                        {surface?.degrees?.length > 0 && currentDegreeIndex !== null && (
                            <div className="surface-degree-info-container">
                                <h1>{surface.title.charAt(0).toUpperCase() + surface.title.slice(1)} at {surface.degrees[currentDegreeIndex].degree}°</h1>
                                <p>{surface.degrees[currentDegreeIndex].description}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
export default SurfaceInfo;
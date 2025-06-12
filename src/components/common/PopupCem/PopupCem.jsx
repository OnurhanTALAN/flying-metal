import "./PopupCem.css";
import cemYilmaz from '../../../assets/images/cem-yilmaz.jpg';
import { useState, useEffect } from "react";

const PopupCem = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
          setIsOpen(true);
          const timeout = setTimeout(() => {
            setIsOpen(false);
          }, 500);
          return () => clearTimeout(timeout);
        }, 5000);
        return () => clearInterval(interval);
      }, []);

    
    return (
        <div className="popup-cem">
            <img src={cemYilmaz} alt="Cem Yilmaz" className={isOpen ? "popup-cem-img" : "popup-cem-img-hidden"} />
        </div>
    );
}
export default PopupCem;
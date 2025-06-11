import { useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import './ImageSequenceBackground.css';

const ImageSequenceBackground = ({ children }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const scaleRef = useRef(1.33);
  const numberOfImages = 289;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const images = useMemo(() => {
    const loadedImages = [];
    
    for (let i = 1; i <= numberOfImages; i++) {
      const img = new Image();
      img.src = new URL(`../../../assets/images/plane-animation-images/main-page-plane-${i}.webp`, import.meta.url).href;
      loadedImages.push(img);
    }

    return loadedImages;
  }, []);

  const render = useCallback(
    (index) => {
      const canvas = canvasRef.current;
      if (canvas && images[index - 1]) {
        const ctx = canvas.getContext('2d');
        const img = images[index - 1];
        
                if (img.complete && img.naturalWidth > 0) {
          ctx.fillStyle = '#333D4Aff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          const scale = scaleRef.current;
          const scaledWidth = img.naturalWidth * scale;
          const scaledHeight = img.naturalHeight * scale;
          
          const offsetX = (canvas.width - scaledWidth) / 2;
          const offsetY = (canvas.height - scaledHeight) / 2;
          
          ctx.drawImage(img, offsetX, offsetY, scaledWidth, scaledHeight);
        } else if (!img.complete) {
          img.onload = () => render(index);
        }
      }
    },
    [images]
  );

  const currentIndex = useTransform(scrollYProgress, [0, 1], [1, numberOfImages]);

  useMotionValueEvent(currentIndex, 'change', (latest) => {
    render(Math.round(Number(latest)));
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const updateCanvasSize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        if (canvas.width <= 480) {
          scaleRef.current = 0.5;
        } else if(canvas.width <= 540){
          scaleRef.current = 0.6;
        } else if (canvas.width <= 768) {
          scaleRef.current = 0.8;
        } else if (canvas.width <= 1024) {
          scaleRef.current = 1.0;
        } else if (canvas.width <= 1280) {
          scaleRef.current = 1.2;
        } else {
          scaleRef.current = 1.33;
        }
        
        const currentFrame = Math.round(Number(currentIndex.get()));
        if (currentFrame) {
          render(currentFrame);
        }
      };
      
      updateCanvasSize();
      window.addEventListener('resize', updateCanvasSize);
      
      return () => window.removeEventListener('resize', updateCanvasSize);
    }
  }, [render, currentIndex]);

  useEffect(() => {
    const timer = setTimeout(() => render(1), 100);
    return () => clearTimeout(timer);
  }, [render]);

  return (
    <div ref={containerRef} className="image-sequence-background">
      <canvas 
        ref={canvasRef}
        className="image-sequence-background__canvas"
      />
      <div className="image-sequence-background__overlay"></div>
      <div className="image-sequence-background__content">
        {children}
      </div>
    </div>
  );
};

export default ImageSequenceBackground; 
import { useEffect, useRef } from 'react';
import '../styles/space.scss';

interface SpaceBackgroundProps {
  blurred?: boolean;
}

const SpaceBackground = ({ blurred = false }: SpaceBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const createStars = () => {
      for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        const size = Math.random() * 3;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        star.className = `star star-${size < 1 ? 'small' : size < 2 ? 'medium' : 'large'}`;
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.animationDelay = `${Math.random() * 2}s`;
        star.style.animationDuration = `${2 + Math.random() * 2}s`;
        
        container.appendChild(star);
      }
    };

    createStars();
  }, []);

  return (
    <div className={`space-background ${blurred ? 'blurred' : ''}`} ref={containerRef}>
      <div className="comet comet-1"></div>
      <div className="comet comet-2"></div>
      <div className="comet comet-3"></div>
      <div className="planet planet-1"></div>
      <div className="planet planet-2"></div>
      <div className="planet planet-3"></div>
    </div>
  );
};

export default SpaceBackground;

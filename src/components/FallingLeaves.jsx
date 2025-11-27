import React, { useEffect, useRef } from 'react';


const NUM_LEAVES = 24;
const leafSVG = (
  <svg width="22" height="28" viewBox="0 0 22 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 27C11 27 21 19 21 9C21 4.02944 16.9706 0 12 0C7.02944 0 3 4.02944 3 9C3 19 11 27 11 27Z" fill="#2ecc71" fillOpacity="0.7"/>
    <path d="M11 27C11 27 21 19 21 9C21 4.02944 16.9706 0 12 0C7.02944 0 3 4.02944 3 9C3 19 11 27 11 27Z" fill="#27ae60" fillOpacity="0.3"/>
  </svg>
);

function random(min, max) {
  return Math.random() * (max - min) + min;
}

const FallingLeaves = () => {
  const containerRef = useRef();

  useEffect(() => {
    const leaves = Array.from(containerRef.current.children);
    leaves.forEach((leaf) => {
      const duration = random(7, 16);
      const delay = random(0, 10);
      const x = random(-5, 100);
      const scale = random(0.25, 0.55);
      const rotate = random(-60, 60);
      leaf.style.left = `${x}vw`;
      leaf.style.animationDuration = `${duration}s`;
      leaf.style.animationDelay = `${delay}s`;
      leaf.style.transform = `scale(${scale}) rotate(${rotate}deg)`;
      leaf.style.opacity = random(0.18, 0.38);
    });
  }, []);

  return (
    <div ref={containerRef} style={{ pointerEvents: 'none', position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 10 }}>
      {Array.from({ length: NUM_LEAVES }).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: '-8vh',
            width: 22,
            height: 28,
            pointerEvents: 'none',
            animation: 'falling-leaf 1s linear infinite',
          }}
          className="falling-leaf"
        >
          {leafSVG}
        </div>
      ))}
      <style>{`
        @keyframes falling-leaf {
          0% { top: -8vh; opacity: 0.2; }
          80% { opacity: 0.32; }
          100% { top: 110vh; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default FallingLeaves;

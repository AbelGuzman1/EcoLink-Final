import React from 'react';
import { Parallax } from 'react-scroll-parallax';

// SVG de ramificación minimalista
const BranchSVG = () => (
  <svg width="100%" height="320" viewBox="0 0 900 320" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', top: 0, left: 0, zIndex: 0 }}>
    <path d="M 0 160 Q 200 40 450 160 Q 700 280 900 160" stroke="#2ECC71" strokeWidth="6" fill="none" />
    <circle cx="150" cy="90" r="18" fill="#1E90FF" opacity="0.13" />
    <circle cx="450" cy="160" r="28" fill="#2ECC71" opacity="0.10" />
    <circle cx="750" cy="230" r="16" fill="#1E90FF" opacity="0.13" />
    <circle cx="300" cy="220" r="12" fill="#2ECC71" opacity="0.10" />
    <circle cx="600" cy="100" r="14" fill="#1E90FF" opacity="0.13" />
  </svg>
);

const AboutParallaxLayers = () => (
  <div style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, zIndex: 0, pointerEvents: 'none' }}>
    <Parallax speed={-20}>
      <BranchSVG />
    </Parallax>
    <Parallax speed={10}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(120deg, #B3E0F2 0%, #D6F5E3 100%)', opacity: 0.08 }} />
    </Parallax>
  </div>
);

export default AboutParallaxLayers;

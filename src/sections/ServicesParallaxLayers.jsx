import React from 'react';
import { ParallaxBanner } from 'react-scroll-parallax';

const ServicesParallaxLayers = () => (
  <ParallaxBanner
    layers={[
      {
        image: '/assets/img/services-bg.png', // Placeholder, reemplazar por imagen real
        speed: -12,
      },
      {
        children: <div style={{ background: 'rgba(30,144,255,0.10)', width: '100%', height: '100%' }} />,
        speed: 0,
      },
    ]}
    style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, zIndex: 0 }}
  />
);

export default ServicesParallaxLayers;

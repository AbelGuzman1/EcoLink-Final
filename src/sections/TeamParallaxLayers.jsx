import React from 'react';
import { ParallaxBanner } from 'react-scroll-parallax';

const TeamParallaxLayers = () => (
  <ParallaxBanner
    layers={[
      {
        image: '/assets/img/team-bg.png', // Placeholder, reemplazar por imagen real
        speed: -10,
      },
      {
        children: <div style={{ background: 'rgba(46,204,113,0.10)', width: '100%', height: '100%' }} />,
        speed: 0,
      },
    ]}
    style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, zIndex: 0 }}
  />
);

export default TeamParallaxLayers;


import React, { useEffect, useState } from 'react';
import styles from './Hero.module.css';
import { motion, useAnimation } from 'framer-motion';
import { ParallaxProvider } from 'react-scroll-parallax';
import HeroParallaxLayers from './HeroParallaxLayers';

import SectionIcon from '../components/SectionIcon';


const Hero = () => {
  const controls = useAnimation();
  const [lastScrollY, setLastScrollY] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 80 && currentY > lastScrollY) {
        setShow(false);
      } else if (currentY < lastScrollY || currentY < 40) {
        setShow(true);
      }
      setLastScrollY(currentY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (show) {
      controls.start({ opacity: 1, y: 0, pointerEvents: 'auto', transition: { duration: 0.7, ease: 'easeOut' } });
    } else {
      controls.start({ opacity: 0, y: 40, pointerEvents: 'none', transition: { duration: 0.5, ease: 'easeIn' } });
    }
  }, [show, controls]);

  return (
    <ParallaxProvider>
      <section id="hero" className={styles.hero}>
        <div className={styles.hero__parallax}>
          <HeroParallaxLayers />
          {/* Fondo animado extra */}
          <div style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            top: 0,
            left: 0,
            zIndex: 1,
            pointerEvents: 'none',
            background: 'radial-gradient(circle at 60% 40%, rgba(46,204,113,0.12) 0%, rgba(30,144,255,0.10) 100%)',
            animation: 'move-bg 12s linear infinite alternate',
          }} />
          <style>{`
            @keyframes move-bg {
              0% { background-position: 60% 40%; }
              100% { background-position: 40% 60%; }
            }
          `}</style>
        </div>
        <motion.div
          className={styles.hero__content}
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
        >
          <SectionIcon section="hero" />
          <motion.h1 className={styles.hero__title} initial={{ opacity: 0, y: 40 }} animate={controls}>
            EcoLink: Conectando Tecnología y Sostenibilidad
          </motion.h1>
          <motion.h2 className={styles.hero__subtitle} initial={{ opacity: 0, y: 40 }} animate={controls}>
            Innovación que transforma experiencias digitales en impacto real
          </motion.h2>
          <motion.button className={styles.hero__cta} whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.97 }}>
            Explora nuestro proyecto
          </motion.button>
        </motion.div>
      </section>
    </ParallaxProvider>
  );
};

export default Hero;

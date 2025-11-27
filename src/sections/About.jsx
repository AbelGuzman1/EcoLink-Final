import React, { useRef } from 'react';
import styles from './About.module.css';
import { ParallaxProvider } from 'react-scroll-parallax';
import { motion, useInView } from 'framer-motion';
import AboutParallaxLayers from './AboutParallaxLayers';
import SectionIcon from '../components/SectionIcon';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-20% 0px -20% 0px' });

  return (
    <ParallaxProvider>
      <section id="about" className={styles.about}>
        <div className={styles.about__parallax}>
          <AboutParallaxLayers />
        </div>
        <motion.div
          ref={ref}
          className={styles.about__content}
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
            <SectionIcon section="about" />
          </motion.div>
          <h2 className={styles.about__title}>Sobre Nosotros</h2>
          <p className={styles.about__text}>
            Somos un equipo apasionado por la tecnología y la sostenibilidad. EcoLink nace para conectar innovación digital con impacto ambiental real, creando experiencias que inspiran y transforman.
          </p>
          <div className={styles.about__mvvs}>
            <div className={styles.about__mvvBlock}>
              <h3 className={styles.about__mvvTitle}>Misión</h3>
              <p className={styles.about__mvvText}>Impulsar proyectos que generen valor social y ecológico, integrando soluciones modernas, creativas y responsables.</p>
            </div>
            <div className={styles.about__mvvBlock}>
              <h3 className={styles.about__mvvTitle}>Visión</h3>
              <p className={styles.about__mvvText}>Ser el puente líder entre innovación digital y sostenibilidad, inspirando a empresas y personas a transformar el mundo.</p>
            </div>
            <div className={styles.about__mvvBlock}>
              <h3 className={styles.about__mvvTitle}>Valores</h3>
              <ul className={styles.about__mvvList}>
                <li>Innovación</li>
                <li>Transparencia</li>
                <li>Compromiso social</li>
                <li>Responsabilidad ambiental</li>
                <li>Colaboración</li>
              </ul>
            </div>
          </div>
          <motion.div className={styles.about__differentiator} whileHover={{ scale: 1.04, boxShadow: '0 8px 32px #2ecc7160' }} transition={{ type: 'spring', stiffness: 180 }}>
            <h3>¿Por qué EcoLink?</h3>
            <p>
              <b>Ofrecemos soluciones digitales sostenibles</b> con enfoque humano y ecológico. Nuestra diferencia: acompañamos a cada cliente con asesoría personalizada, tecnología de vanguardia y compromiso real con el impacto ambiental. ¡No solo digitalizamos, conectamos personas y planeta!
            </p>
          </motion.div>
        </motion.div>
      </section>
    </ParallaxProvider>
  );
};

export default About;

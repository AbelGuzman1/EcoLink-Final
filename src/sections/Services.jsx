import React from 'react';
import { ParallaxProvider } from 'react-scroll-parallax';
import { motion } from 'framer-motion';
import { FaLeaf, FaCloud, FaRocket, FaUsers } from 'react-icons/fa';

import styles from './Services.module.css';
import ServicesParallaxLayers from './ServicesParallaxLayers';
import SectionIcon from '../components/SectionIcon';

const services = [
  {
    name: 'Consultoría Sostenible',
    desc: 'Asesoría en integración de tecnología y sostenibilidad para empresas y proyectos.',
    icon: <FaLeaf className={styles.services__icon} />,
    direction: 'left',
  },
  {
    name: 'Soluciones Cloud',
    desc: 'Implementación de infraestructuras en la nube eficientes y responsables.',
    icon: <FaCloud className={styles.services__icon} />,
    direction: 'right',
  },
  {
    name: 'Innovación Digital',
    desc: 'Desarrollo de productos y experiencias digitales con impacto positivo.',
    icon: <FaRocket className={styles.services__icon} />,
    direction: 'up',
  },
  {
    name: 'Capacitación y Comunidad',
    desc: 'Formación y eventos para impulsar la conciencia tecnológica y ambiental.',
    icon: <FaUsers className={styles.services__icon} />,
    direction: 'down',
  },
];

const getVariant = (direction) => {
  switch (direction) {
    case 'left':
      return {
        hidden: { opacity: 0, x: -60 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.7, type: 'spring' } },
        exit: { opacity: 0, x: -60, transition: { duration: 0.4 } },
      };
    case 'right':
      return {
        hidden: { opacity: 0, x: 60 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.7, type: 'spring' } },
        exit: { opacity: 0, x: 60, transition: { duration: 0.4 } },
      };
    case 'up':
      return {
        hidden: { opacity: 0, y: 60 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, type: 'spring' } },
        exit: { opacity: 0, y: 60, transition: { duration: 0.4 } },
      };
    case 'down':
      return {
        hidden: { opacity: 0, y: -60 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, type: 'spring' } },
        exit: { opacity: 0, y: -60, transition: { duration: 0.4 } },
      };
    default:
      return {};
  }
};

const Services = () => {
  return (
    <ParallaxProvider>
      <section id="services" className={styles.services}>
        <div className={styles.services__parallax}>
          <ServicesParallaxLayers />
        </div>
        <div className={styles.services__content}>
          <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
            <SectionIcon section="services" />
          </motion.div>
          <h2 className={styles.services__title}>Servicios</h2>
          <div className={styles.services__list}>
            {services.map((s, i) => (
              <motion.div
                className={styles.services__item}
                key={s.name}
                initial="hidden"
                whileInView="visible"
                exit="exit"
                viewport={{ once: false, amount: 0.3 }}
                variants={getVariant(s.direction)}
              >
                {s.icon}
                <div className={styles.services__name}>{s.name}</div>
                <div className={styles.services__desc}>{s.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </ParallaxProvider>
  );
};

export default Services;

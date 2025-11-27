import React, { useRef } from 'react';
import { ParallaxProvider } from 'react-scroll-parallax';
import { motion, useInView } from 'framer-motion';

import { FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import ContactParallaxLayers from './ContactParallaxLayers';
import SectionIcon from '../components/SectionIcon';
import styles from './Contact.module.css';

const socials = [
  { icon: <FaLinkedin className={styles.contact__icon} />, url: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: <FaTwitter className={styles.contact__icon} />, url: 'https://twitter.com', label: 'Twitter' },
  { icon: <FaEnvelope className={styles.contact__icon} />, url: 'mailto:info@ecolink.com', label: 'Email' },
];

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-20% 0px -20% 0px' });

  return (
    <ParallaxProvider>
      <section id="contact" className={styles.contact}>
        <div className={styles.contact__parallax}>
          <ContactParallaxLayers />
        </div>
        <motion.div
          ref={ref}
          className={styles.contact__contentWrapper}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className={styles.contact__formSide}>
            <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
              <SectionIcon section="contact" />
            </motion.div>
            <h2 className={styles.contact__title}>Contacto</h2>
            <motion.form
              className={styles.contact__form}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, type: 'spring' }}
              style={{ boxShadow: '0 4px 24px rgba(30,144,255,0.10)', borderRadius: 16, background: '#fff' }}
            >
              <motion.input className={styles.contact__input} type="text" placeholder="Nombre" required whileFocus={{ borderColor: '#2ECC71' }} />
              <motion.input className={styles.contact__input} type="email" placeholder="Correo electrónico" required whileFocus={{ borderColor: '#1E90FF' }} />
              <motion.textarea className={styles.contact__textarea} rows={4} placeholder="Mensaje" required whileFocus={{ borderColor: '#2ECC71' }} />
              <motion.button
                className={styles.contact__button}
                type="submit"
                whileHover={{ scale: 1.09, backgroundColor: '#2ECC71' }}
                whileTap={{ scale: 0.97 }}
              >
                Enviar
              </motion.button>
            </motion.form>
            <div className={styles.contact__socials}>
              {socials.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.7 }}
                  transition={{ duration: 0.5 + i * 0.15, type: 'spring', bounce: 0.5 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
          <div className={styles.contact__mapSide}>
            <iframe
              title="EcoLink Ubicación"
              src="https://www.google.com/maps?q=Instituto+Tecnol%C3%B3gico+de+Las+Am%C3%A9ricas+(ITLA)&output=embed"
              style={{ width: '100%', height: '100%', border: 'none', borderRadius: 16 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </motion.div>
      </section>
    </ParallaxProvider>
  );
};

export default Contact;

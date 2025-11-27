import React from 'react';
import { FaLeaf, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => (
  <footer style={{
    width: '100vw',
    background: 'linear-gradient(90deg, #A8E6CF 0%, #B3E0F2 100%)',
    color: '#23272F',
    padding: '2.5rem 0 1.2rem 0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    boxShadow: '0 -2px 24px rgba(30,144,255,0.08)'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 22 }}>
      <FaLeaf color="#2ECC71" size={28} /> EcoLink
    </div>
    <div style={{ margin: '1.2rem 0 0.7rem 0', fontSize: 15, opacity: 0.8, textAlign: 'center', maxWidth: 420 }}>
      Conectando tecnología y sostenibilidad. Proyecto universitario 2025.<br />
      Síguenos:
    </div>
    <div style={{ display: 'flex', gap: 18, marginBottom: 10 }}>
      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: '#1E90FF', fontSize: 22 }}><FaInstagram /></a>
      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: '#2ECC71', fontSize: 22 }}><FaLinkedin /></a>
      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: '#1E90FF', fontSize: 22 }}><FaTwitter /></a>
    </div>
    <div style={{ fontSize: 13, opacity: 0.7 }}>
      &copy; {new Date().getFullYear()} EcoLink. Todos los derechos reservados.
    </div>
  </footer>
);

export default Footer;

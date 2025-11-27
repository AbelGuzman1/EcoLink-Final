import React from 'react';
import styles from './Navbar.module.css';
import logoImg from '../assets/img/logo.png';

const links = [
  { href: '#hero', label: 'Inicio' },
  { href: '#about', label: 'Sobre Nosotros' },
  { href: '#team', label: 'Equipo' },
  { href: '#services', label: 'Servicios' },
  { href: '#contact', label: 'Contacto' },
];

const scrollToSection = (e, href) => {
  e.preventDefault();
  const section = document.querySelector(href);
  if (section) {
    window.scrollTo({
      top: section.offsetTop - 60,
      behavior: 'smooth',
    });
  }
};

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navbar__logo}>
        EcoLink
        <span className={styles.navbar__logoIcon}>
          <img src={logoImg} alt="EcoLink logo" />
        </span>
      </div>
      <div className={styles.navbar__links}>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={styles.navbar__link}
            onClick={(e) => scrollToSection(e, l.href)}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;

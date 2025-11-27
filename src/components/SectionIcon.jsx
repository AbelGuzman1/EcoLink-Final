import React from 'react';
import { FaLeaf, FaUserFriends, FaInfoCircle, FaCogs, FaEnvelope } from 'react-icons/fa';

const icons = {
  hero: <FaLeaf color="#2ECC71" size={48} />, // Inicio
  about: <FaInfoCircle color="#1E90FF" size={44} />, // Sobre Nosotros
  team: <FaUserFriends color="#2ECC71" size={44} />, // Equipo
  services: <FaCogs color="#1E90FF" size={44} />, // Servicios
  contact: <FaEnvelope color="#2ECC71" size={44} />, // Contacto
};

const SectionIcon = ({ section }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', marginBottom: 12, marginRight: 8 }}>
    {icons[section]}
  </span>
);

export default SectionIcon;

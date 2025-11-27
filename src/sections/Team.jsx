import React from 'react';
import styles from './Team.module.css';
import { ParallaxProvider } from 'react-scroll-parallax';
import { motion } from 'framer-motion';
import TeamParallaxLayers from './TeamParallaxLayers';
import SectionIcon from '../components/SectionIcon';
import stacyImg from '../assets/img/stacy.jpg';
import abelImg from '../assets/img/abel.jpg';
import alendyImg from '../assets/img/alendy.jpg';

const members = [
	{
		name: 'Stacy García Grimes',
		role: 'CEO y Estrategia Comercial',
		bio: 'Lidera el área de marketing y estrategia digital, conectando con jóvenes emprendedores y comercios. Experta en ventas B2B y alianzas. Herramientas: Photoshop, Illustrator, Marketing Digital.',
		photo: stacyImg,
	},
	{
		name: 'Abel Elías Guzmán Del Orbe',
		role: 'CTO y Producto',
		bio: 'Desarrollador cloud y arquitecto tecnológico. Experiencia en soporte, automatización y recursos visuales. Certificaciones: Azure, Aviatrix, Oracle Cloud.',
		photo: abelImg,
	},
	{
		name: 'Alendy Paredes',
		role: 'COO y Operaciones',
		bio: 'Coordina tareas y cronogramas. Creativa en diseño gráfico y contenido digital. Herramientas: Photoshop, Illustrator, InDesign, Canva, Premiere.',
		photo: alendyImg,
	},
];

const cardVariants = {
	hidden: { opacity: 0, scale: 0.7 },
	visible: { opacity: 1, scale: 1, transition: { duration: 0.7, type: 'spring' } },
	exit: { opacity: 0, scale: 0.7, transition: { duration: 0.4 } },
};

const Team = () => {
	return (
		<ParallaxProvider>
			<section id="team" className={styles.team}>
				<div className={styles.team__parallax}>
					<TeamParallaxLayers />
				</div>
				<div className={styles.team__content}>
					<motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
						<SectionIcon section="team" />
					</motion.div>
					<h2 className={styles.team__title}>Nuestro Equipo</h2>
					<div className={styles.team__cards}>
						{/* Orden fijo: Stacy, Abel, Alendy */}
						<motion.div
							className={styles.team__card}
							key={members[0].name}
							initial="hidden"
							whileInView="visible"
							exit="exit"
							viewport={{ once: false, amount: 0.3 }}
							variants={cardVariants}
							tabIndex={0}
						>
							<div className={styles.team__cardInner}>
								<div className={styles.team__cardFront}>
									<img src={members[0].photo} alt={members[0].name} className={styles.team__photo} />
									<div className={styles.team__name}>{members[0].name}</div>
									<div className={styles.team__role}>{members[0].role}</div>
								</div>
								<div className={styles.team__cardBack} style={{
									background: 'linear-gradient(135deg, #2ecc71 0%, #1e90ff 100%)',
									animation: 'rgbflip 3s linear infinite alternate',
									color: '#fff',
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
									justifyContent: 'center',
									padding: '1.2rem 0.7rem',
									fontSize: '0.97rem',
									textAlign: 'center',
									minHeight: 0,
									minWidth: 0,
								}}>
									<div className={styles.team__name} style={{ color: '#fff', fontWeight: 700 }}>{members[0].name}</div>
									<div className={styles.team__role} style={{ color: '#F5F5F5', fontWeight: 500 }}>{members[0].role}</div>
									<div className={styles.team__bio} style={{ whiteSpace: 'pre-line', fontSize: '0.97rem', color: '#fff', textAlign: 'center', padding: '0.2rem 0.1rem', maxHeight: 120, overflow: 'auto' }}>{members[0].bio}</div>
									<style>{`
                    @keyframes rgbflip {
                      0% { background: linear-gradient(135deg, #2ecc71 0%, #1e90ff 100%); }
                      100% { background: linear-gradient(135deg, #1e90ff 0%, #2ecc71 100%); }
                    }
                  `}</style>
								</div>
							</div>
						</motion.div>
						<motion.div
							className={styles.team__card}
							key={members[1].name}
							initial="hidden"
							whileInView="visible"
							exit="exit"
							viewport={{ once: false, amount: 0.3 }}
							variants={cardVariants}
							tabIndex={0}
						>
							<div className={styles.team__cardInner}>
								<div className={styles.team__cardFront}>
									<img src={members[1].photo} alt={members[1].name} className={styles.team__photo} />
									<div className={styles.team__name}>{members[1].name}</div>
									<div className={styles.team__role}>{members[1].role}</div>
								</div>
								<div className={styles.team__cardBack} style={{
									background: 'linear-gradient(135deg, #2ecc71 0%, #1e90ff 100%)',
									animation: 'rgbflip 3s linear infinite alternate',
									color: '#fff',
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
									justifyContent: 'center',
									padding: '1.2rem 0.7rem',
									fontSize: '0.97rem',
									textAlign: 'center',
									minHeight: 0,
									minWidth: 0,
								}}>
									<div className={styles.team__name} style={{ color: '#fff', fontWeight: 700 }}>{members[1].name}</div>
									<div className={styles.team__role} style={{ color: '#F5F5F5', fontWeight: 500 }}>{members[1].role}</div>
									<div className={styles.team__bio} style={{ whiteSpace: 'pre-line', fontSize: '0.97rem', color: '#fff', textAlign: 'center', padding: '0.2rem 0.1rem', maxHeight: 120, overflow: 'auto' }}>{members[1].bio}</div>
									<style>{`
                    @keyframes rgbflip {
                      0% { background: linear-gradient(135deg, #2ecc71 0%, #1e90ff 100%); }
                      100% { background: linear-gradient(135deg, #1e90ff 0%, #2ecc71 100%); }
                    }
                  `}</style>
								</div>
							</div>
						</motion.div>
						<motion.div
							className={styles.team__card}
							key={members[2].name}
							initial="hidden"
							whileInView="visible"
							exit="exit"
							viewport={{ once: false, amount: 0.3 }}
							variants={cardVariants}
							tabIndex={0}
						>
							<div className={styles.team__cardInner}>
								<div className={styles.team__cardFront}>
									<img src={members[2].photo} alt={members[2].name} className={styles.team__photo} />
									<div className={styles.team__name}>{members[2].name}</div>
									<div className={styles.team__role}>{members[2].role}</div>
								</div>
								<div className={styles.team__cardBack} style={{
									background: 'linear-gradient(135deg, #2ecc71 0%, #1e90ff 100%)',
									animation: 'rgbflip 3s linear infinite alternate',
									color: '#fff',
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
									justifyContent: 'center',
									padding: '1.2rem 0.7rem',
									fontSize: '0.97rem',
									textAlign: 'center',
									minHeight: 0,
									minWidth: 0,
								}}>
									<div className={styles.team__name} style={{ color: '#fff', fontWeight: 700 }}>{members[2].name}</div>
									<div className={styles.team__role} style={{ color: '#F5F5F5', fontWeight: 500 }}>{members[2].role}</div>
									<div className={styles.team__bio} style={{ whiteSpace: 'pre-line', fontSize: '0.97rem', color: '#fff', textAlign: 'center', padding: '0.2rem 0.1rem', maxHeight: 120, overflow: 'auto' }}>{members[2].bio}</div>
									<style>{`
                    @keyframes rgbflip {
                      0% { background: linear-gradient(135deg, #2ecc71 0%, #1e90ff 100%); }
                      100% { background: linear-gradient(135deg, #1e90ff 0%, #2ecc71 100%); }
                    }
                  `}</style>
								</div>
							</div>
						</motion.div>
					</div>
				</div>
			</section>
		</ParallaxProvider>
	);
};

export default Team;

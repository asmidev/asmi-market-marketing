import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import ScrollLine from '../../components/ScrollLine/ScrollLine'
import DemoContent from '../../components/DemoContent/DemoContent'
import styles from './GuidesPage.module.css'

const FADE_UP = (delay = 0) => ({
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function GuidesPage() {
	const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

	useEffect(() => {
		if (window.innerWidth < 1024) return;
		const handleMouseMove = (e) => {
			const x = (e.clientX / window.innerWidth - 0.5) * 40;
			const y = (e.clientY / window.innerHeight - 0.5) * 40;
			setMousePos({ x, y });
		};
		window.addEventListener('mousemove', handleMouseMove);
		return () => window.removeEventListener('mousemove', handleMouseMove);
	}, []);


	return (
		<div className={styles.page} style={{ '--mouse-x': `${mousePos.x}px`, '--mouse-y': `${mousePos.y}px` }}>
			<div className={styles.orbLeft} aria-hidden="true" />
			<div className={styles.orbRight} aria-hidden="true" />
			<Navbar />
			
			<main className={styles.main}>
				<div className={styles.header}>
					<motion.span className={styles.badge} {...FADE_UP(0.1)}>
						✦ Qo'llanmalar
					</motion.span>
					<motion.h1 className={styles.title} {...FADE_UP(0.2)}>
						Biznesingizni Biz Bilan Boshlang
					</motion.h1>
					<motion.p className={styles.desc} {...FADE_UP(0.3)}>
						Onlayn do'konni sozlash, mahsulot qo'shish va sotuvlarni
						oshirish bo'yicha batafsil qo'llanmalar.
					</motion.p>
				</div>

				<ScrollLine />

				<motion.div className={styles.content} {...FADE_UP(0.4)}>
					<DemoContent type="GuidesPage" />
				</motion.div>
			</main>

			<Footer />
		</div>
	)
}

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../../components/Footer/Footer'
import Navbar from '../../components/Navbar/Navbar'
import ScrollLine from '../../components/ScrollLine/ScrollLine'
import styles from './HomePage.module.css'
import DeviceShowcase from './components/DeviceShowcase'

/* ─── Animation variants ──────────────────────────── */
const FLOAT_VARIANTS = {
	animate: {
		y: [0, -20, 0],
		transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
	},
}

const FADE_UP = (delay = 0) => ({
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.5, delay },
})

const FADE_UP_VIEWPORT = (delay = 0) => ({
	initial: { opacity: 0, y: 24 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.5, delay },
})

/* ─── Data ────────────────────────────────────────── */
const STATS = [
	{ value: '2 400+', label: 'Foydalanuvchi' },
	{ value: '18 000+', label: 'Mahsulot' },
	{ value: '99.9%', label: 'Ishonchlilik' },
]

const FEATURES = [
	{
		icon: '\u26a1',
		title: 'Tezkor sozlash',
		desc: "Bir necha daqiqada do'koningizni ishga tushiring. Hech qanday texnik bilim talab qilinmaydi.",
	},
	{
		icon: '\ud83d\udcf1',
		title: 'Telegram Mini App',
		desc: "Mijozlaringiz Telegram ichida do'koningizni ochib, xarid qilishi mumkin.",
	},
	{
		icon: '\ud83d\udcca',
		title: 'Real-time tahlil',
		desc: "Sotuv statistikasini jonli kuzating. Qaysi mahsulot ko'p sotilishini darhol biling.",
	},
	{
		icon: '\ud83d\udd12',
		title: "Xavfsiz to'lovlar",
		desc: "JWT autentifikatsiya va shifrlangan ma'lumotlar bilan biznesingiz himoyada.",
	},
	{
		icon: '\ud83e\udd16',
		title: 'Bot integratsiyasi',
		desc: 'Telegram bot orqali buyurtmalarni avtomatik qabul qiling va mijozlarga javob bering.',
	},
	{
		icon: '\ud83d\ude80',
		title: 'Bulutli saqlash',
		desc: "Mahsulot rasmlari Cloudinary'da saqlanadi - tez yuklash, abadiy saqlash.",
	},
]

const TESTIMONIALS = [
	{
		name: 'Aziz Karimov',
		role: "Kiyim do'koni egasi",
		avatar: '/man1.webp',
		text: "Platformaga o'tganimdan keyin oylik sotuv hajmim 3 barobarga oshdi. Telegram bot orqali buyurtmalar qabul qilish juda qulay!",
	},
	{
		name: 'Malika Yusupova',
		role: 'Kosmetika biznes egasi',
		avatar: '/woman.webp',
		text: "Rasmiy veb-sayt yaratishga vaqtim yo'q edi. Bu platforma menga 1 kunda onlayn do'kon ochib berdi.",
	},
	{
		name: 'Jasur Toshmatov',
		role: 'Elektronika sotuvchisi',
		avatar: '/man2.webp',
		text: "Admin paneli juda sodda va qulay. Mahsulot qo'shish, o'chirish - hammasi bir joyda.",
	},
]

const HOW_IT_WORKS = [
	{
		step: '01',
		title: "Ro'yxatdan o'ting",
		desc: 'Admin paneliga kiring va do\'koningizni yarating.',
	},
	{
		step: '02',
		title: "Mahsulot qo'shing",
		desc: 'Rasm, narx va tavsifni kiriting. Kategoriyalarga ajrating.',
	},
	{
		step: '03',
		title: 'Bot ulang',
		desc: 'Telegram botingizni sozlang va Mini App URL ni belgilang.',
	},
	{
		step: '04',
		title: 'Sotuv boshlang',
		desc: "Mijozlaringiz Telegram orqali mahsulotlaringizni ko'rib, buyurtma beradi.",
	},
]

/* ─── Component ───────────────────────────────────── */
export default function HomePage() {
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
			<Navbar />

			{/* ───── Hero ───── */}
			<section className={styles.hero}>
				<div className={styles.heroOrbLeft} aria-hidden />
				<div className={styles.heroOrbRight} aria-hidden />

				<motion.div
					variants={FLOAT_VARIANTS}
					animate='animate'
					className={styles.floatingSquare}
					aria-hidden
				/>
				<motion.div
					variants={FLOAT_VARIANTS}
					animate='animate'
					className={styles.floatingCircle}
					aria-hidden
				/>

				<div className={styles.heroContent}>
					<motion.div {...FADE_UP(0)}>
						<span className={styles.heroBadge}>
							✦ Kichik biznes uchun platforma
						</span>
					</motion.div>

					<motion.h1 className={styles.heroTitle} {...FADE_UP(0.1)}>
						Mahsulotlaringizni dunyoga taqdim eting
					</motion.h1>

					<motion.p className={styles.heroSubtitle} {...FADE_UP(0.2)}>
						Biznesingizni onlayn olib boring. Mahsulotlaringizni bir joyda
						boshqaring va mijozlaringizga ko'rsating.
					</motion.p>

					<motion.div className={styles.heroCta} {...FADE_UP(0.3)}>
						<Link to='/contact' className={`btn btn-primary ${styles.ctaBtn}`}>
							Hamkorlikni boshlash →
						</Link>
						<Link
							to='/about'
							className={`btn btn-outline ${styles.ctaBtn}`}
						>
							Biz haqimizda
						</Link>
					</motion.div>

					<motion.div className={styles.heroStats} {...FADE_UP(0.45)}>
						{STATS.map(s => (
							<div key={s.label} className={styles.heroStat}>
								<span className={styles.heroStatValue}>{s.value}</span>
								<span className={styles.heroStatLabel}>{s.label}</span>
							</div>
						))}
					</motion.div>
				</div>

				<motion.div
					className={styles.heroAnimation}
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
				>
					<DeviceShowcase />
				</motion.div>
			</section>

			<ScrollLine />

			{/* ───── Features ───── */}
			<section className={`${styles.section} ${styles.featuresSection}`}>
				<div className='container'>
					<motion.div className={styles.sectionHeader} {...FADE_UP_VIEWPORT(0)}>
						<span className={styles.heroBadge}>✦ Imkoniyatlar</span>
						<h2 className={`${styles.sectionTitle} ${styles.gradientText}`}>
							Nima uchun bizni tanlashadi?
						</h2>
						<p className={styles.sectionSubtitle}>
							Kichik biznesingizni katta muvaffaqiyatga olib borish uchun barcha
							kerakli vositalar bir joyda.
						</p>
					</motion.div>

					<div className={styles.featuresGrid}>
						{FEATURES.map((f, i) => (
							<motion.div
								key={f.title}
								className={styles.featureCard}
								{...FADE_UP_VIEWPORT(i * 0.08)}
							>
								<div className={styles.featureIconWrap}>
									<span className={styles.featureIcon}>{f.icon}</span>
								</div>
								<h3 className={styles.featureTitle}>{f.title}</h3>
								<p className={styles.featureDesc}>{f.desc}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			<ScrollLine />

			{/* ───── How it works ───── */}
			<section className={`${styles.section} ${styles.howSection}`}>
				<div className='container'>
					<motion.div className={styles.sectionHeader} {...FADE_UP_VIEWPORT(0)}>
						<span className={styles.heroBadge}>✦ Jarayon</span>
						<h2 className={`${styles.sectionTitle} ${styles.gradientText}`}>
							4 qadam — tayyor do&apos;kon
						</h2>
					</motion.div>

					<div className={styles.howGrid}>
						{HOW_IT_WORKS.map((h, i) => (
							<motion.div
								key={h.step}
								className={styles.howCard}
								{...FADE_UP_VIEWPORT(i * 0.1)}
							>
								<div className={styles.howStep}>{h.step}</div>
								<h3 className={styles.howTitle}>{h.title}</h3>
								<p className={styles.howDesc}>{h.desc}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			<ScrollLine />

			{/* ───── Testimonials ───── */}
			<section className={`${styles.section} ${styles.testimonialsSection}`}>
				<div className='container'>
					<motion.div className={styles.sectionHeader} {...FADE_UP_VIEWPORT(0)}>
						<span className={styles.heroBadge}>✦ Mijozlar fikri</span>
						<h2 className={`${styles.sectionTitle} ${styles.gradientText}`}>
							Biznesmen hamkasblarimiz nima deydi?
						</h2>
					</motion.div>

					<div className={styles.testimonialsGrid}>
						{TESTIMONIALS.map((t, i) => (
							<motion.div
								key={t.name}
								className={styles.testimonialCard}
								{...FADE_UP_VIEWPORT(i * 0.1)}
							>
								<div className={styles.testimonialQuote}>&ldquo;</div>
								<p className={styles.testimonialText}>{t.text}</p>
								<div className={styles.testimonialAuthor}>
									<span className={styles.testimonialAvatar}>
										<img src={t.avatar} alt={t.name} />
									</span>
									<div>
										<div className={styles.testimonialName}>{t.name}</div>
										<div className={styles.testimonialRole}>{t.role}</div>
									</div>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			<ScrollLine />

			{/* ───── CTA Banner ───── */}
			<section className={`${styles.section} ${styles.ctaSection}`}>
				<div className='container'>
					<motion.div className={styles.ctaBanner} {...FADE_UP_VIEWPORT(0)}>
						<div className={styles.ctaBannerOrb} aria-hidden />
						<span className={styles.heroBadge}>✦ Boshlang</span>
						<h2 className={`${styles.ctaBannerTitle} ${styles.gradientText}`}>
							Do&apos;koningizni bugun oching
						</h2>
						<p className={styles.ctaBannerSubtitle}>
							Hoziroq platforma bilan tanishing. Admin panelga kiring va
							birinchi mahsulotingizni qo&apos;shing — bepul!
						</p>
						<div className={styles.ctaBannerActions}>
							<Link to='/contact' className='btn btn-primary'>
								🚀 Hoziroq boshlang
							</Link>
						</div>
					</motion.div>
				</div>
			</section>

			<Footer />
		</div>
	)
}

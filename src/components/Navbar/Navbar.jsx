import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'

const NAV_LINKS = [
	{ to: '/', label: 'Bosh sahifa' },
	{ to: '/about', label: 'Biz haqimizda' },
]

export default function Navbar() {
	const [scrolled, setScrolled] = useState(false)
	const [menuOpen, setMenuOpen] = useState(false)
	const location = useLocation()

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 20)
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	// Close mobile menu on route change
	useEffect(() => setMenuOpen(false), [location])

	// Prevent body scroll when menu is open
	useEffect(() => {
		if (menuOpen) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = 'unset'
		}
		return () => {
			document.body.style.overflow = 'unset'
		}
	}, [menuOpen])

	return (
		<motion.nav
			initial={{ y: -80, opacity: 0 }}
			animate={{ y: 0, opacity: 1 }}
			transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
			className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}
			aria-label='Main navigation'
		>
			{/* Brand */}
			<Link to='/' className={styles.brandLink}>
				<motion.div whileHover={{ scale: 1.02 }} className={styles.brand}>
					<div className={styles.brandIcon}>✦</div>
					<span className={styles.brandName}>Mini-Market</span>
				</motion.div>
			</Link>

			{/* Desktop Nav */}
			<div className={styles.desktopNav}>
				{NAV_LINKS.map(link => (
					<Link key={link.to} to={link.to} className={styles.navLinkWrapper}>
						<motion.div
							whileHover={{ scale: 1.02 }}
							className={`${styles.navLink} ${location.pathname === link.to ? styles.navLinkActive : ''}`}
						>
							{link.label}
						</motion.div>
					</Link>
				))}

				<Link
					to='/contact'
					className={`btn btn-primary ${styles.adminBtn}`}
				>
					Bog'lanish →
				</Link>
			</div>

			{/* Mobile Hamburger */}
			<button
				onClick={() => setMenuOpen(o => !o)}
				className={`${styles.hamburger} btn-ghost`}
				aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
				aria-expanded={menuOpen}
			>
				<motion.span
					animate={{ rotate: menuOpen ? 90 : 0 }}
					transition={{ duration: 0.3 }}
				>
					{menuOpen ? '✕' : '☰'}
				</motion.span>
			</button>

			{/* Mobile Menu */}
			<AnimatePresence>
				{menuOpen && (
					<motion.div
						initial={{ opacity: 0, x: '100%' }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: '100%' }}
						transition={{ type: 'spring', damping: 25, stiffness: 200 }}
						className={styles.mobileMenu}
					>
						<div className={styles.mobileMenuBrand}>
							<div className={styles.brandIcon}>✦</div>
							<span className={styles.brandName}>Mini-Market</span>
						</div>
						
						<div className={styles.mobileLinksWrapper}>
							{NAV_LINKS.map((link, i) => (
								<motion.div
									key={link.to}
									initial={{ opacity: 0, x: 20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.1 + i * 0.1 }}
								>
									<Link
										to={link.to}
										className={`${styles.mobileLink} ${location.pathname === link.to ? styles.mobileLinkActive : ''}`}
									>
										{link.label}
									</Link>
								</motion.div>
							))}
							<motion.div
								initial={{ opacity: 0, x: 20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: 0.3 }}
							>
								<Link
									to='/contact'
									className={`btn btn-primary ${styles.mobileAdminBtn}`}
								>
									Bog'lanish →
								</Link>
							</motion.div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</motion.nav>
	)
}

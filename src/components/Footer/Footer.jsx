import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

const SOCIALS = [
	{ emoji: '✈️', label: 'Telegram', to: '/contact' },
	{ emoji: '💻', label: 'GitHub', to: '/contact' },
]

const LINKS = [
	{
		title: 'Kompaniya',
		items: [
			{ label: 'Biz haqimizda', to: '/about' },
			{ label: 'Blog', to: '/blog' },
			{ label: 'Aloqa', to: '/contact' },
		],
	},
	{
		title: 'Yordam',
		items: [
			{ label: 'Yordam markazi', to: '/help' },
			{ label: "Qo'llanmalar", to: '/guides' },
			{ label: 'API hujjatlar', to: '/api-docs' },
			{ label: 'Status', to: '/status' },
		],
	},
	{
		title: 'Huquqiy',
		items: [
			{ label: 'Shartlar', to: '/terms' },
			{ label: 'Maxfiylik', to: '/privacy' },
			{ label: 'Kuki siyosati', to: '/cookies' },
		],
	},
]

export default function Footer() {
	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<div className={styles.footerGrid}>
					{/* Brand Column */}
					<div className={styles.footerBrandCol}>
						<div className={styles.footerBrand}>
							<span className={styles.brandIcon}>✦</span> BIZNES
						</div>
						<p className={styles.footerTagline}>
							Kichik bizneslar uchun eng qulay onlayn savdo platformasi. Soting,
							boshqaring va o'sing.
						</p>
						<div className={styles.footerSocials}>
							{SOCIALS.map(s => (
								<a
									key={s.label}
									href={s.to}
									className={styles.footerSocialBtn}
									aria-label={s.label}
									target='_blank'
									rel='noopener noreferrer'
								>
									{s.emoji}
								</a>
							))}
						</div>
					</div>

					{/* Link Columns */}
					<div className={styles.footerLinksGrid}>
						{LINKS.map(col => (
							<div key={col.title} className={styles.footerCol}>
								<h4 className={styles.footerColTitle}>{col.title}</h4>
								<ul className={styles.footerLinkList}>
									{col.items.map(item => (
										<li key={item.label}>
											<Link to={item.to} className={styles.footerLink}>
												{item.label}
											</Link>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>

				<div className={styles.footerBottom}>
					<div className={styles.footerCopyright}>
						© 2026 Biznes Platform. Barcha huquqlar himoyalangan.
					</div>
					<div className={styles.footerMeta}>
						<a
							href='https://asmitech.vercel.app'
							target='_blank'
							rel='noopener noreferrer'
						>
							asmitech.uz
						</a>
						<span className={styles.separator}>•</span>
						<span>O'zbekistonda tayyorlangan 🇺🇿</span>
					</div>
				</div>
			</div>
		</footer>
	)
}

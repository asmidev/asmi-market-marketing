import { useEffect, useState } from 'react'
import './Tablet.css'

/* ─── Bar chart data ─────────────────────────── */
const BAR_DATA = [
	{ h: '60%', color: 'rgba(139,92,246,0.38)' },
	{ h: '78%', color: 'rgba(139,92,246,0.38)' },
	{ h: '92%', color: 'linear-gradient(180deg,#60a5fa,#3b82f6)', glow: true },
	{ h: '68%', color: 'rgba(139,92,246,0.38)' },
	{ h: '84%', color: 'linear-gradient(180deg,#a78bfa,#7c3aed)' },
]

/* ─── Main export ─────────────────────────────── */
export default function EcommerceTablet() {
	const [total, setTotal] = useState(0)

	useEffect(() => {
		const iv = setInterval(() => {
			setTotal(v => (v >= 75379 ? 75379 : v + Math.ceil(Math.random() * 1500)))
		}, 70)
		return () => clearInterval(iv)
	}, [])

	return (
		<div className='et-scene'>
			<div className='et-tablet'>
				<div className='et-frame'>
					<div className='et-screen'>
						<div className='et-status-bar'>
							<span>9:41 AM</span>
							<span>100% 🔋</span>
						</div>
						
						<div className='et-content'>
							<div className='et-header'>
								<div>
									<div className='et-greeting'>Salom, Admin 👋</div>
									<div className='et-title'>DokonBot Tablet</div>
								</div>
								<div className='et-avatar'>✦</div>
							</div>

							<div className='et-main-grid'>
								<div className='et-row'>
									<div className='et-card et-analytics'>
										<div className='et-label'>Savdo Tahlili</div>
										<div className='et-bars'>
											{BAR_DATA.map((b, i) => (
												<div
													key={i}
													className='et-bar'
													style={{
														height: b.h,
														background: b.color,
														animationDelay: `${i * 0.1}s`,
														boxShadow: b.glow ? '0 0 10px rgba(96,165,250,0.4)' : 'none',
													}}
												/>
											))}
										</div>
									</div>

									<div className='et-stats-stack'>
										<div className='et-card et-stats'>
											<div className='et-label'>Jami Savdo</div>
											<div className='et-value'>{total.toLocaleString()} so'm</div>
											<div className='et-live'><span className='et-dot' /> Jonli</div>
										</div>
										<div className='et-card et-stats-mini'>
											<div className='et-label'>Buyurtmalar</div>
											<div className='et-val-small'>1,280</div>
										</div>
									</div>
								</div>

								<div className='et-card et-orders'>
									<div className='et-label'>So'nggi Buyurtmalar</div>
									<div className='et-orders-flex'>
										<div className='et-order-item'><span>iPhone 15 Pro</span> <span>✅</span></div>
										<div className='et-order-item'><span>MacBook Air M3</span> <span>🔄</span></div>
										<div className='et-order-item'><span>AirPods Pro</span> <span>🚚</span></div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

import { useEffect, useState } from 'react'
import './Desktop.css'

/* ─── Bar chart data ─────────────────────────── */
const BAR_DATA = [
	{ h: '60%', color: 'rgba(139,92,246,0.38)' },
	{ h: '78%', color: 'rgba(139,92,246,0.38)' },
	{ h: '42%', color: 'rgba(139,92,246,0.38)' },
	{ h: '92%', color: 'linear-gradient(180deg,#60a5fa,#3b82f6)', glow: true },
	{ h: '68%', color: 'rgba(139,92,246,0.38)' },
	{ h: '84%', color: 'linear-gradient(180deg,#a78bfa,#7c3aed)' },
	{ h: '52%', color: 'rgba(139,92,246,0.38)' },
]

/* ─── Automation pipeline ─────────────────────── */
const NODES = [
	{ label: 'Buyurtma', icon: '📦' },
	{ label: "To'lov", icon: '💳' },
	{ label: 'Ombor', icon: '🏭' },
	{ label: 'Yetkazib', icon: '🚚' },
	{ label: 'Tasdiq', icon: '✅' },
]

const ORDERS = [
	{ name: 'iPhone 15 Pro', price: '18 990 000', status: '✅' },
	{ name: 'MacBook Air M3', price: '32 500 000', status: '🔄' },
	{ name: 'AirPods Pro', price: '5 490 000', status: '🚚' },
]

/* ─── Sub-components ──────────────────────────── */

function AnalyticsCard() {
	return (
		<div className='ed-analytics'>
			<div className='ed-card-header'>
				<div>
					<div className='ed-label'>Savdo Tahlili</div>
					<div className='ed-value'>₿ 48,290</div>
				</div>
				<div className='ed-badge'>
					<span>↑</span> 23.5%
				</div>
			</div>

			<div className='ed-bars'>
				{BAR_DATA.map((b, i) => (
					<div
						key={i}
						className='ed-bar'
						style={{
							height: b.h,
							background: b.color,
							animationDelay: `${i * 0.1}s`,
							boxShadow: b.glow ? '0 0 15px rgba(96,165,250,0.4)' : 'none',
						}}
					/>
				))}
			</div>
		</div>
	)
}

function AutomationPanel() {
	const W = 400
	const step = W / (NODES.length - 1)

	return (
		<div className='ed-automation'>
			<div className='ed-label' style={{ marginBottom: '16px' }}>Avtomatlashtirish</div>
			<div className='ed-nodes-container'>
				<svg width='100%' height='80' viewBox={`0 0 ${W} 80`} overflow='visible'>
					<defs>
						<linearGradient id='deskLineGrad' x1='0' y1='0' x2='100%' y2='0'>
							<stop offset='0' stopColor='#7c3aed' />
							<stop offset='1' stopColor='#3b82f6' />
						</linearGradient>
					</defs>
					<line
						x1='0' y1='35' x2={W} y2='35'
						stroke='url(#deskLineGrad)'
						strokeWidth='1.5'
						strokeDasharray='6 4'
						opacity='0.3'
					/>
					{NODES.map((n, i) => {
						const cx = i * step
						return (
							<g key={i}>
								<rect
									x={cx - 22} y={15} width={44} height={40} rx={10}
									className='ed-node-rect'
									fill='rgba(139, 92, 246, 0.1)'
									stroke='rgba(139, 92, 246, 0.3)'
								/>
								<text x={cx} y={42} textAnchor='middle' fontSize='16'>{n.icon}</text>
								<text x={cx} y={72} textAnchor='middle' fill='rgba(255,255,255,0.4)' fontSize='9'>{n.label}</text>
								<circle cx={cx} cy={15} r='3.5' fill='#60a5fa' className='ed-blink' style={{ animationDelay: `${i * 0.4}s` }} />
							</g>
						)
					})}
				</svg>
			</div>
		</div>
	)
}

function DashboardStats() {
	const [total, setTotal] = useState(0)

	useEffect(() => {
		const iv = setInterval(() => {
			setTotal(v => (v >= 124580 ? 124580 : v + Math.ceil(Math.random() * 2500)))
		}, 60)
		return () => clearInterval(iv)
	}, [])

	return (
		<div className='ed-stats-grid'>
			<div className='ed-stat-card ed-main-stat'>
				<div className='ed-label'>Jami Savdo</div>
				<div className='ed-mega-value'>{total.toLocaleString()} so'm</div>
				<div className='ed-live-indicator'>
					<span className='ed-dot' /> Jonli sinxronlash
				</div>
			</div>
			
			<div className='ed-mini-stats'>
				<div className='ed-stat-card'>
					<div className='ed-stat-icon'>🛒</div>
					<div className='ed-label'>Buyurtmalar</div>
					<div className='ed-stat-val'>847</div>
				</div>
				<div className='ed-stat-card'>
					<div className='ed-stat-icon'>📦</div>
					<div className='ed-label'>Ombor</div>
					<div className='ed-stat-val'>2,847</div>
				</div>
			</div>

			<div className='ed-orders-panel'>
				<div className='ed-label'>So'nggi Buyurtmalar</div>
				<div className='ed-orders-list'>
					{ORDERS.map((o, i) => (
						<div key={i} className='ed-order-row'>
							<span className='ed-oname'>{o.name}</span>
							<span className='ed-ostatus'>{o.status}</span>
							<span className='ed-oprice'>{o.price} so'm</span>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

/* ─── Main export ─────────────────────────────── */
export default function EcommerceDesktop() {
	return (
		<div className='ed-scene'>
			<div className='ed-monitor'>
				{/* ── Screen Section ── */}
				<div className='ed-screen-container'>
					<div className='ed-screen-bezel'>
						<div className='ed-camera' />
						<div className='ed-screen-content'>
							<div className='ed-sidebar'>
								<div className='ed-logo'>✦</div>
								<div className='ed-nav-items'>
									{[0, 1, 2, 3].map(i => (
										<div key={i} className={`ed-nav-dot ${i === 0 ? 'active' : ''}`} />
									))}
								</div>
								<div className='ed-user-avatar' />
							</div>
							
							<div className='ed-main'>
								<div className='ed-topbar'>
									<div className='ed-search-bar' />
									<div className='ed-notifications'>🔔</div>
								</div>

								<div className='ed-dashboard'>
									<div className='ed-row'>
										<AnalyticsCard />
										<DashboardStats />
									</div>
									<AutomationPanel />
								</div>
							</div>
						</div>
					</div>
					<div className='ed-screen-back' />
				</div>

				{/* ── Stand Structure ── */}
				<div className='ed-stand'>
					<div className='ed-stand-neck' />
					<div className='ed-stand-base' />
				</div>
			</div>
		</div>
	)
}

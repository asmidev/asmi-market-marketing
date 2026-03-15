import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import EcommerceDesktop from './Desktop'
import './DeviceShowcase.css'
import EcommercePhone from './iphone'
import EcommerceTablet from './Tablet'

const DEVICES = [
	{ id: 'desktop', component: EcommerceDesktop, label: 'Desktop' },
	{ id: 'tablet', component: EcommerceTablet, label: 'Tablet' },
	{ id: 'phone', component: EcommercePhone, label: 'Phone' },
]

export default function DeviceShowcase() {
	const [index, setIndex] = useState(0)

	useEffect(() => {
		const timer = setInterval(() => {
			setIndex(prev => (prev + 1) % DEVICES.length)
		}, 4000) // Switch every 4 seconds
		return () => clearInterval(timer)
	}, [])

	const CurrentDevice = DEVICES[index].component

	return (
		<div className='ds-container'>
			<AnimatePresence mode='wait'>
				<motion.div
					key={DEVICES[index].id}
					initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
					animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
					exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
					transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
					className='ds-wrapper'
				>
					<CurrentDevice />
				</motion.div>
			</AnimatePresence>

			{/* Device Indicators */}
			<div className='ds-indicators'>
				{DEVICES.map((d, i) => (
					<button
						key={d.id}
						onClick={() => setIndex(i)}
						className={`ds-dot ${index === i ? 'active' : ''}`}
						aria-label={`Switch to ${d.label}`}
					/>
				))}
			</div>
		</div>
	)
}

import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import styles from './ScrollLine.module.css'

export default function ScrollLine({ className = '' }) {
	const { scrollYProgress } = useScroll()
	
	// Spring for smooth motion
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 100,
		damping: 30,
		restDelta: 0.001
	})

	const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])

	return (
		<div className={`${styles.container} ${className}`}>
			<motion.div 
				className={styles.line}
				style={{ 
					scaleX,
					opacity,
					transformOrigin: "left"
				}}
			/>
			<div className={styles.glow} />
		</div>
	)
}

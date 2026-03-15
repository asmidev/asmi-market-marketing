import express from 'express'

import axios from 'axios'

const router = express.Router()

router.post('/', async (req, res) => {
	try {
		const TOKEN = process.env.TELEGRAM_TOKEN
		const CHAT_ID = process.env.TELEGRAM_CHAT_ID
		const { name, email, phone, topic, message } = req.body

		const text = `
📩 *Yangi murojaat*

👤 *Ism:* ${name}

📧 *Email:* ${email}

📞 *Telefon:* ${phone || 'kiritilmagan'}

📌 *Mavzu:* ${topic || 'belgilanmagan'}

💬 *Xabar:*
${message}
    `.trim()

		await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
			chat_id: CHAT_ID,
			text,
			parse_mode: 'Markdown',
		})

		res.json({ ok: true })
	} catch (err) {
		console.error('Telegram error:', err.response?.data || err.message)
		res.status(500).json({ ok: false, error: 'Xabar yuborishda xatolik' })
	}
})

export default router

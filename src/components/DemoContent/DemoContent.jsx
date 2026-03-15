import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import styles from './DemoContent.module.css';

const FADE_UP = (delay = 0) => ({
	initial: { opacity: 0, y: 20 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.5, delay, ease: 'easeOut' },
});

/* ════════ DATA ════════ */
const BLOG_POSTS = [
	{
		date: "14 Mart, 2026",
		tag: 'Ecommerce',
		title: 'Telegram orqali sotuvlarni 3 barobar oshirish sirlari',
		desc: "O'zbekiston bozorida Telegram Mini App orqali savdo qilishning afzalliklari va mijozlarni jalb qilishning zamonaviy usullari haqida batafsil qo'llanma.",
		icon: '🚀'
	},
	{
		date: "02 Fevral, 2026",
		tag: 'Marketing',
		title: "Mijozlarni ushlab qolish: Loyallik dasturlari qanday ishlaydi?",
		desc: "Yangi mijoz topishdan ko'ra, eskisini ushlab qolish arzonroq. Qanday qilib mijozlarga chegirmalar va bonuslar berish orqali savdoni oshirish mumkin?",
		icon: '🤝'
	},
	{
		date: "28 Yanvar, 2026",
		tag: 'Texnologiya',
		title: "Sun'iy intellekt (AI) elektron tijoratni qanday o'zgartirmoqda?",
		desc: "Mahsulot tavsiyalaridan tortib chat-botlargacha — AI yordamida kichik biznesingizni qanday qilib avtomatlashtirishingiz mumkinligi haqida maqola.",
		icon: '🤖'
	},
	{
		date: "15 Yanvar, 2026",
		tag: 'Tahlil',
		title: "Nega sizning onlayn do'koningizda sotuvlar past?",
		desc: "Foydalanuvchi interfeysi (UI), to'lov jarayonining murakkabligi va ishonchsizlik asosiy sabablar bo'lishi mumkin. Xatolarni qanday tuzatish kerak?",
		icon: '📉'
	}
];

const JOBS = [
	{
		title: 'Senior Frontend Dasturchi (React / Next.js)',
		type: 'To\'liq stavka',
		location: 'Toshkent / Masofaviy',
		desc: "Platformamizning foydalanuvchi interfeysini takomillashtirish va yangi funksiyalarni qo'shish uchun tajribali Frontend dasturchi qidiryapmiz.",
		reqs: ["React va Next.js da kamida 3 yillik tajriba", "TypeScript bilan ishlash ko'nikmasi", "Framer Motion kabi animatsiya kutubxonalarini bilish"]
	},
	{
		title: 'Backend Dasturchi (Node.js / Express)',
		type: 'To\'liq stavka',
		location: 'Toshkent',
		desc: "Yuqori yuklamali (highload) tizimlarni ishlab chiqish, ma'lumotlar bazasini optimallashtirish va API larni yaratish bo'yicha mutaxassis.",
		reqs: ["Node.js va Express da 2+ yillik tajriba", "PostgreSQL / MongoDB bazalari bilan ishlash", "Mikroservislar arxitekturasini tushunish"]
	},
	{
		title: 'Mijozlarni qo\'llab-quvvatlash menejeri',
		type: 'Smena asosida',
		location: 'Toshkent',
		desc: "Mijozlarimizdan tushayotgan savollarga tezkor javob berish, ularga platformadan foydalanishda yordam berish va muammolarni hal qilish.",
		reqs: ["O'zbek va rus tillarini mukammal bilish", "Kommunikabelik va muammolarni tez hal qilish qobiliyati", "IT sohasiga qiziqish"]
	}
];

const HELP_CATEGORIES = [
	{
		icon: '⚙️',
		title: 'Hisobni sozlash',
		desc: "Parolni qanday o'zgartirish, profil ma'lumotlarini yangilash va hisobni xavfsiz saqlash.",
	},
	{
		icon: '💳',
		title: 'To\'lov tizimlari',
		desc: "Click, Payme, Uzum va xalqaro to'lov tizimlarini do'konga qanday ulash bo'yicha yo'riqnoma.",
	},
	{
		icon: '📦',
		title: 'Mahsulotlar va Kategoriyalar',
		desc: "Yangi mahsulot qo'shish, rasmlarni yuklash va ularni toifalar bo'yicha ajratish sirlari.",
	},
	{
		icon: '📱',
		title: 'Telegram Mini App (Bot)',
		desc: "Do'koningizni Telegram botga qanday ulaysiz? Mini App orqali mijozlar qanday xarid qiladi?",
	},
	{
		icon: '🚚',
		title: 'Yetkazib berish sozlamalari',
		desc: "Yandex Go va pochta xizmatlari orqali yetkazib berish narxlarini to'g'ri belgilash.",
	},
	{
		icon: '🔒',
		title: 'Xavfsizlik va Maxfiylik',
		desc: "Ma'lumotlaringizni himoya qilish va ikkilamchi autentifikatsiyani (2FA) yoqish.",
	}
];

const GUIDES = [
	{
		title: "Boshlang'ich qadamlar: Ro'yxatdan o'tish",
		desc: "Platformaga to'g'ri ro'yxatdan o'tish va do'koningiz uchun qisqa hamda esda qolarli nom (domen) tanlash jarayoni. Shaxsiy profilingizni tasdiqlash uchun telefon raqami va elektron pochtadan qanday foydalanish ko'rsatilgan.",
		time: "3 daqiqa"
	},
	{
		title: "Birinchi mahsulotni joylash",
		desc: "Admin panel orqali mahsulot rasmlari, narxi, chegirma va qisqacha ta'rifini kiritish, hamda mahsulot omborda qancha qolganligini nazorat qilishni sozlash. Bunda rasmlar sifatli qilib Cloudinary serverlariga avtomatik yuklanadi.",
		time: "5 daqiqa"
	},
	{
		title: "To'lov usullarini ulash",
		desc: "Sotuvlaringizni rasmiylashtirish uchun kassangizga to'lov tizimlarini (Payme / Click) biriktirish. Tokenlarni olish va API kalitlarini admin panelga to'g'ri joylashtirish tartibi.",
		time: "10 daqiqa"
	},
	{
		title: "Telegram Botni ishga tushirish",
		desc: "Telegram Botfather orqali o'z botingizni yaratish, uni platformaga ulash va Web App (Mini App) tugmasini sozlash. Shu orqali mijozlar hech qanday brauzerga kirmasdan, to'g'ridan-to'g'ri Telegram ichida xaridni amalga oshiradilar.",
		time: "15 daqiqa"
	}
];

const API_ENDPOINTS = [
	{
		method: 'GET',
		path: '/v1/products',
		title: "Barcha mahsulotlarni olish",
		desc: "Do'koningizdagi barcha faol mahsulotlar ro'yxatini sahifalangan (pagination) formatda qaytaradi.",
		code: `fetch('https://api.biznes.uz/v1/products?page=1&limit=20', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
})
.then(res => res.json())
.then(data => console.log(data));`
	},
	{
		method: 'POST',
		path: '/v1/orders',
		title: "Yangi buyurtma yaratish",
		desc: "Tashqi tizimdan (masalan mobil ilovadan) do'koningizga to'g'ridan-to'g'ri yangi buyurtma yuborish uchun ishlatiladi.",
		code: `fetch('https://api.biznes.uz/v1/orders', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    customer_phone: "+998901234567",
    items: [ { product_id: "p_123", qty: 2 } ],
    payment_method: "click"
  })
})`
	}
];

const LEGAL_CONTENT = {
	TermsPage: [
		{ title: '1. Umumiy qoidalar', text: "Ushbu Foydalanish shartlari (keyingi o'rinlarda «Shartlar») bizning tizimimizdan foydalanuvchi barcha mijozlar bilan munosabatlarni tartibga soladi. Platformaga kirish orqali siz ushbu shartlarni to'liq qabul qilasiz." },
		{ title: '2. Xizmatlarni taqdim etish', text: "Biz 99.9% uzluksiz ishlashni (uptime) kafolatlashga harakat qilamiz. Biroq, texnik ishlar, server yangilanishlari yoki fors-major holatlarida xizmatlar vaqtinchalik to'xtab qolishi mumkin." },
		{ title: '3. Foydalanuvchi javobgarligi', text: "Foydalanuvchi platforma orqali sotilayotgan mahsulotlarning qonuniyligi, ro'yxatdan o'tkazilganligi va haqiqiyligi uchun to'liq javobgar hisoblanadi. Kontrabanda, qurol yoki taqiqlangan dorilarni sotish qat'iyan man etiladi." },
		{ title: '4. To\'lovlar va qaytarish', text: "Platforma xizmatlari uchun to'lovlar oylik obuna asosida yechiladi. Obuna bekor qilinganda, foydalanilmagan kunlar uchun pul qaytarilmaydi. Agar xatolik tufayli noto'g'ri pul yechilsa, 7 ish kuni ichida shikoyat arizasi ko'rib chiqiladi." },
		{ title: '5. Shartlarni o\'zgartirish', text: "Biz ushbu Shartlarni istalgan vaqtda ogohlantirishsiz o'zgartirish huquqiga egamiz. Muhim o'zgarishlar haqida foydalanuvchilarga email orqali yoki admin panel orqali xabar beriladi." }
	],
	PrivacyPage: [
		{ title: '1. Ma\'lumotlarni yig\'ish', text: "Biz sizning ism-sharifingiz, telefon raqamingiz, elektron pochtangiz hamda do'koningiz va tranzaksiyalaringiz haqidagi ma'lumotlarni ro'yxatdan o'tganingizda va tizimdan foydalanganingizda to'playmiz." },
		{ title: '2. Ma\'lumotlardan foydalanish', text: "Yig'ilgan ma'lumotlar xizmat ko'rsatish sifatini oshirish, to'lovlarni qayta ishlash, mijozlarga moslashtirilgan xizmatlarni taklif etish va xavfsizlik maqsadlarida ishlatiladi. Tizimimizdagi hisobingiz xavfsizligi doimo ustuvor." },
		{ title: '3. Uchinchi shaxslarga uzatish', text: "Sizning shaxsiy ma'lumotlaringiz hech qachon uchinchi shaxslarga (marketing kompaniyalariga) sotilmaydi. Biroq, huquqni muhofaza qiluvchi organlar rasmiy so'rov yuborganda ma'lumot taqdim etilishi mumkin." },
		{ title: '4. Xavfsizlik standartlari', text: "Barcha API chaqiruvlari va ma'lumotlarni uzatish HTTPS shifrlangan tarmoq orqali, xalqaro 256-bitli SSL standarti yordamida himoyalangandir. Parollar kuchli xesh (BCrypt) ko'rinishida saqlanadi." },
		{ title: '5. Huquqlaringiz', text: "Siz istalgan vaqtda profildagi ma'lumotlaringizni o'zgartirishingiz yoki tizimdan profilingizni to'liq (barcha do'kon ma'lumotlari bilan birga) o'chirib tashlash huquqiga egasiz." }
	],
	CookiesPage: [
		{ title: '1. Kukilar (Cookies) nima?', text: "Kukilar — bu sizning qurilmangizga (kompyuter, smartfon) saqlanadigan kichik matnli fayllar. Ular saytimiz sizning xohish-istaklaringizni (masalan, til yoki avtorizatsiya holatini) eslab qolishiga yordam beradi." },
		{ title: '2. Biz qanday kukilardan foydalanamiz?', text: "Biz ikkita asosiy kuki turidan foydalanamiz: 1) Zaruriy kukilar – tizimga kirish (sessiya) va xavfsizlik uchun. 2) Tahliliy kukilar – foydalanuvchilar qaysi sahifalarga ko'proq kirishini (Google Analytics orqali) aniqlash uchun." },
		{ title: '3. Uchinchi tomon kukilari', text: "Platformada ayrim tashqi xizmatlar (masalan, to'lov shlyuzlari, YouTube videolari) o'zlarining kukilarini joylashtirishi mumkin. Biz ular ustidan nazoratga ega emasmiz." },
		{ title: '4. Kukilarni boshqarish', text: "Siz o'z brauzeringiz sozlamalari orqali kukilarni butunlay o'chirib qo'yishingiz mumkin. Ammo bu tizimimizning ayrim qismlari (masalan, admin panelga kirish) ishlashiga xalaqit berishi mumkin." }
	]
};

/* ════════ RENDERER ════════ */
export default function DemoContent({ type }) {
	const renderContent = () => {
		switch (type) {
			case 'BlogPage':
				return (
					<div className={styles.grid}>
						{BLOG_POSTS.map((post, i) => (
							<motion.div key={i} className={styles.card} {...FADE_UP(i * 0.1)}>
								<div className={styles.imagePlaceholder}>
									<span className={styles.icon}>{post.icon}</span>
								</div>
								<div className={styles.cardBody}>
									<div className={styles.cardMeta}>
										<span className={styles.tag}>{post.tag}</span>
										<span className={styles.date}>{post.date}</span>
									</div>
									<h3 className={styles.cardTitle}>{post.title}</h3>
									<p className={styles.cardDesc}>{post.desc}</p>
									<span className={styles.link}>O'qish →</span>
								</div>
							</motion.div>
						))}
					</div>
				);
			
			case 'CareersPage':
				return (
					<div className={styles.list}>
						<motion.p className={styles.introText} {...FADE_UP(0)}>
							Agar siz texnologiya sohasida O'zbekistondagi eng ilg'or elektron tijorat platformalaridan birini 
							qurishda ishtirok etishni xohlasangiz, jamoamizga qo'shiling! Bizga o'xshagan ijodkor yoshlar kerak.
						</motion.p>
						{JOBS.map((job, i) => (
							<motion.div key={i} className={styles.listItem} {...FADE_UP(i * 0.1 + 0.1)}>
								<div className={styles.listIcon}>💼</div>
								<div className={styles.listText}>
									<h3>{job.title}</h3>
									<div className={styles.jobMeta}>
										<span>🕒 {job.type}</span>
										<span>📍 {job.location}</span>
									</div>
									<p className={styles.jobDesc}>{job.desc}</p>
									<div className={styles.jobReqs}>
										<strong>Talablar:</strong>
										<ul>
											{job.reqs.map((req, j) => <li key={j}>{req}</li>)}
										</ul>
									</div>
								</div>
								<button className={styles.actionBtn}>Topshirish</button>
							</motion.div>
						))}
					</div>
				);
			
			case 'HelpPage':
				return (
					<div className={styles.helpGrid}>
						{HELP_CATEGORIES.map((topic, i) => (
							<motion.div key={i} className={styles.helpBox} {...FADE_UP(i * 0.1)}>
								<span className={styles.helpIcon}>{topic.icon}</span>
								<h3>{topic.title}</h3>
								<p>{topic.desc}</p>
								<div className={styles.helpLink}>Maqolalarni ko'rish →</div>
							</motion.div>
						))}
						
						<motion.div className={styles.helpContact} {...FADE_UP(0.6)}>
							<h3>Savolingizga javob topmadingizmi?</h3>
							<p>Bizning qo'llab-quvvatlash jamoamiz sizga yordam berishga tayyor. 24/7 aloqadamiz.</p>
							<a href="/contact" className={styles.actionBtn}>Biz bilan bog'lanish</a>
						</motion.div>
					</div>
				);
			
			case 'GuidesPage':
				return (
					<div className={styles.timelineWrapper}>
						<div className={styles.timeline}>
							{GUIDES.map((step, i) => (
								<motion.div key={i} className={styles.stepItem} {...FADE_UP(i * 0.1)}>
									<div className={styles.stepNumber}>{i + 1}</div>
									<div className={styles.stepContent}>
										<div className={styles.stepHeader}>
											<h3>{step.title}</h3>
											<span className={styles.stepTime}>⏱ {step.time}</span>
										</div>
										<p>{step.desc}</p>
									</div>
								</motion.div>
							))}
						</div>
					</div>
				);
			
			case 'ApiDocsPage':
				return (
					<div className={styles.apiLayout}>
						<motion.p className={styles.introText} {...FADE_UP(0)}>
							Tizimingizni bizning platforma bilan integratsiya qilish uchun ochiq REST API dan foydalaning. 
							Barcha so'rovlar JSON formatida bo'lishi va <strong>Bearer Token</strong> bilan tasdiqlanishi kerak.
						</motion.p>
						
						<div className={styles.endpoints}>
							{API_ENDPOINTS.map((ep, i) => (
								<motion.div key={i} className={styles.endpointCard} {...FADE_UP(i * 0.1 + 0.1)}>
									<div className={styles.epHeader}>
										<span className={styles.epMethod} data-method={ep.method}>{ep.method}</span>
										<span className={styles.epPath}>{ep.path}</span>
									</div>
									<h4 className={styles.epTitle}>{ep.title}</h4>
									<p className={styles.epDesc}>{ep.desc}</p>
									
									<div className={styles.codeBlock}>
										<div className={styles.codeHeader}>
											<span className={styles.dot} style={{ background: '#ff5f56' }} />
											<span className={styles.dot} style={{ background: '#ffbd2e' }} />
											<span className={styles.dot} style={{ background: '#27c93f' }} />
										</div>
										<pre className={styles.codeContent}>
											<code>{ep.code}</code>
										</pre>
									</div>
								</motion.div>
							))}
						</div>
					</div>
				);
			
			case 'StatusPage':
				return (
					<div className={styles.statusLayout}>
						<motion.div className={styles.overallStatus} {...FADE_UP(0)}>
							<div className={styles.pulseOuter}>
								<div className={styles.pulseInner}></div>
							</div>
							<h2>Barcha tizimlar normal ishlamoqda</h2>
							<p>Oxirgi yangilanish: bugun, 14:30 (UTC+5)</p>
						</motion.div>

						<div className={styles.statusList}>
							{['Asosiy e-commerce yadro', 'API serverlari', 'To\'lov shlyuzlari ruxsati', 'Telegram Bot integratsiyasi', 'Cloudinary CDN (Rasmlar)'].map((service, i) => (
								<motion.div key={i} className={styles.statusItem} {...FADE_UP(i * 0.05 + 0.1)}>
									<span className={styles.statusName}>{service}</span>
									<div className={styles.statusGroup}>
										<span className={styles.uptime}>100% Uptime</span>
										<div className={styles.statusCheck}>
											<span className={styles.statusIndicator} /> Faol
										</div>
									</div>
								</motion.div>
							))}
						</div>
						
						<motion.div className={styles.historyBlock} {...FADE_UP(0.4)}>
							<h3>Oxirgi 30 kunlik tarix</h3>
							<p>Ohirgi 30 kun ichida hech qanday jiddiy uzilishlar kuzatilmadi. Rejalashtirilgan texnik ishlar tungi vaqtda muvaffaqiyatli yakunlandi.</p>
						</motion.div>
					</div>
				);
			
			case 'TermsPage':
			case 'PrivacyPage':
			case 'CookiesPage':
				const docs = LEGAL_CONTENT[type];
				return (
					<div className={styles.docLayout}>
						{docs.map((section, i) => (
							<motion.div key={i} className={styles.docSection} {...FADE_UP(i * 0.1)}>
								<h3>{section.title}</h3>
								<p>{section.text}</p>
							</motion.div>
						))}
					</div>
				);
				
			default:
				return (
					<motion.div className={styles.defaultBlock} {...FADE_UP(0.1)}>
						Tez orada bu yerda ma'lumotlar paydo bo'ladi...
					</motion.div>
				);
		}
	};

	return <div className={styles.wrapper}>{renderContent()}</div>;
}

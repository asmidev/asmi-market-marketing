import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import contactRoute from './routes/contact.js'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/contact', contactRoute)

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', target: 'marketing-backend' })
})

// Run server locally if not in Vercel
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  const PORT = process.env.PORT || 5001;
  app.listen(PORT, () => {
    console.log(`🚀 Marketing Server: http://localhost:${PORT}`);
  });
}

// Vercel serverless function export
export default app

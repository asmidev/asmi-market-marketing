import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import HomePage from './pages/HomePage/HomePage'
import AboutPage from './pages/AboutPage/AboutPage'
import ContactPage from './pages/ContactPage/ContactPage'
import BlogPage from './pages/BlogPage/BlogPage'
import HelpPage from './pages/HelpPage/HelpPage'
import GuidesPage from './pages/GuidesPage/GuidesPage'
import ApiDocsPage from './pages/ApiDocsPage/ApiDocsPage'
import StatusPage from './pages/StatusPage/StatusPage'
import TermsPage from './pages/TermsPage/TermsPage'
import PrivacyPage from './pages/PrivacyPage/PrivacyPage'
import CookiesPage from './pages/CookiesPage/CookiesPage'
import './index.css'

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/about" element={<AboutPage />} />
				<Route path="/contact" element={<ContactPage />} />
				<Route path="/blog" element={<BlogPage />} />
				<Route path="/help" element={<HelpPage />} />
				<Route path="/guides" element={<GuidesPage />} />
				<Route path="/api-docs" element={<ApiDocsPage />} />
				<Route path="/status" element={<StatusPage />} />
				<Route path="/terms" element={<TermsPage />} />
				<Route path="/privacy" element={<PrivacyPage />} />
				<Route path="/cookies" element={<CookiesPage />} />
			</Routes>
			<Toaster position="top-right" />
		</BrowserRouter>
	)
}

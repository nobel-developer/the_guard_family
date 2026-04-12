import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import { LanguageProvider } from './contexts/LanguageContext'
import { AdminProvider } from './contexts/AdminContext'
import { SiteContentProvider } from './contexts/SiteContentContext'
import Home from './pages/Home'
import ImpactStories from './pages/ImpactStories'
import OurOrganisation from './pages/OurOrganisation'
import OurTeam from './pages/OurTeam'
import Projects from './pages/Projects'
import Newsletter from './pages/Newsletter'
import Scholarships from './pages/Scholarships'
import Volunteer from './pages/Volunteer'
import Gallery from './pages/Gallery'
import Donate from './pages/Donate'
import ContactPage from './pages/ContactPage'
import JoinUs from './pages/JoinUs'
import Library from './pages/Library'
import Opportunities from './pages/Opportunities'
import PartnersPage from './pages/PartnersPage'
import SuggestPage from './pages/SuggestPage'
import FAQ from './pages/FAQ'
import Unsubscribe from './pages/Unsubscribe'
import AIAssistant from './components/AIAssistant'
import CookieBanner from './components/CookieBanner'
import AccessibilityWidget from './components/AccessibilityWidget'
import ErrorBoundary from './components/ErrorBoundary'

// Admin pages are lazy-loaded so a crash inside them never blanks the public site
const Admin      = lazy(() => import('./pages/Admin'))
const SuperAdmin = lazy(() => import('./pages/SuperAdmin'))
const AdminPanel = lazy(() => import('./pages/AdminPanel'))
const CMSPanel   = lazy(() => import('./pages/CMSPanel'))

function AppLayout() {
  const location = useLocation()

  const isAdminRoute =
    location.pathname.startsWith('/admin') ||
    location.pathname.startsWith('/superadmin') ||
    location.pathname.startsWith('/adminpanel')

  // ── Admin routes ───────────────────────────────────────────────────────────
  // Completely isolated from the public site — no Navigation, Footer, AI widget,
  // Cookie Banner, or Accessibility Widget. Each admin component is self-contained
  // (handles its own login screen and dashboard).
  if (isAdminRoute) {
    return (
      <ErrorBoundary>
        <Suspense fallback={<div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>Loading...</div>}>
          <Routes>
            {/* More-specific /admin/cms must come before the wildcard /admin/* */}
            <Route path="/admin/cms"    element={<CMSPanel />} />
            <Route path="/admin/*"      element={<Admin />} />
            <Route path="/superadmin/*" element={<SuperAdmin />} />
            <Route path="/adminpanel"   element={<AdminPanel />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    )
  }

  // ── Public website ─────────────────────────────────────────────────────────
  return (
    <ErrorBoundary>
      <Navigation />
      <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>}>
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/impact-stories" element={<ImpactStories />} />
          <Route path="/our-organisation" element={<OurOrganisation />} />
          <Route path="/about"            element={<OurOrganisation />} />
          <Route path="/team"           element={<OurTeam />} />
          <Route path="/projects"       element={<Projects />} />
          <Route path="/faq"            element={<FAQ />} />
          <Route path="/newsletter"     element={<Newsletter />} />
          <Route path="/scholarships"   element={<Navigate to="/opportunities" replace />} />
          <Route path="/volunteer"      element={<Volunteer />} />
          <Route path="/gallery"        element={<Gallery />} />
          <Route path="/library"        element={<Library />} />
          <Route path="/opportunities"  element={<Opportunities />} />
          <Route path="/partners"       element={<PartnersPage />} />
          <Route path="/suggest"        element={<SuggestPage />} />
          <Route path="/donate"         element={<Donate />} />
          <Route path="/contact"        element={<ContactPage />} />
          <Route path="/join"           element={<JoinUs />} />
          <Route path="/unsubscribe"    element={<Unsubscribe />} />
        </Routes>
      </Suspense>
      <Footer />
      <AIAssistant />
      <CookieBanner />
      <AccessibilityWidget />
    </ErrorBoundary>
  )
}

function App() {
  return (
    <AdminProvider>
      <LanguageProvider>
        <SiteContentProvider>
          <BrowserRouter>
            <AppLayout />
          </BrowserRouter>
        </SiteContentProvider>
      </LanguageProvider>
    </AdminProvider>
  )
}

export default App

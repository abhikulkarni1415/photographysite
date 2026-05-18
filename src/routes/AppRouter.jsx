import { Suspense, lazy } from 'react'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import LoadingScreen from '../components/common/LoadingScreen'
import PageTransition from '../components/common/PageTransition'
import ProtectedRoute from '../components/common/ProtectedRoute'
import AdminLayout from '../layouts/AdminLayout'
import MainLayout from '../layouts/MainLayout'

const HomePage = lazy(() => import('../pages/HomePage'))
const AboutPage = lazy(() => import('../pages/AboutPage'))
const ServicesPage = lazy(() => import('../pages/ServicesPage'))
const PortfolioPage = lazy(() => import('../pages/PortfolioPage'))
const VideosPage = lazy(() => import('../pages/VideosPage'))
const ClientsPage = lazy(() => import('../pages/ClientsPage'))
const TestimonialsPage = lazy(() => import('../pages/TestimonialsPage'))
const ContactPage = lazy(() => import('../pages/ContactPage'))
const LoginPage = lazy(() => import('../pages/LoginPage'))
const DashboardPage = lazy(() => import('../pages/admin/DashboardPage'))
const ManagePage = lazy(() => import('../pages/admin/ManagePage'))

const AppRouter = () => (
  <Router>
    <Suspense fallback={<LoadingScreen />}>
      <PageTransition>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="media" element={<ManagePage title="Manage Gallery" description="Upload, organize, and delete images using Supabase storage and metadata." />} />
              <Route path="videos" element={<ManagePage title="Manage Videos" description="Curate wedding highlights, trending projects, and cinematic reels." />} />
              <Route path="testimonials" element={<ManagePage title="Manage Testimonials" description="Publish client reviews and control homepage testimonial content." />} />
              <Route path="leads" element={<ManagePage title="Contact Leads" description="View incoming leads, filters, and follow-up priorities." />} />
              <Route path="settings" element={<ManagePage title="Homepage Slider" description="Control hero media assets and featured campaigns from admin panel." />} />
            </Route>
          </Route>
        </Routes>
      </PageTransition>
    </Suspense>
  </Router>
)

export default AppRouter

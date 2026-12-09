import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import AdminGate              from './components/admin/AdminGate'
import RouteTracker        from './components/RouteTracker'
import ErrorBoundary       from './components/ErrorBoundary'
import CookieConsent       from './components/CookieConsent'
import SplashScreen        from './components/SplashScreen'
import Home3D              from './pages/Home3D'

const CaseStudyJobly        = lazy(() => import('./pages/CaseStudyJobly'))
const About                 = lazy(() => import('./pages/About'))
const Work                  = lazy(() => import('./pages/Work'))
const Products              = lazy(() => import('./pages/Products'))
const Blog                  = lazy(() => import('./pages/Blog'))
const BlogPost              = lazy(() => import('./pages/BlogPost'))
const ProductReceptionist   = lazy(() => import('./pages/ProductReceptionist'))
const CaseStudyHarshaFarms  = lazy(() => import('./pages/CaseStudyHarshaFarms'))
const CaseStudyIronHouse    = lazy(() => import('./pages/CaseStudyIronHouse'))
const ProductNivasa         = lazy(() => import('./pages/ProductNivasa'))
const ProductMorsel         = lazy(() => import('./pages/ProductMorsel'))
const ProductHospital         = lazy(() => import('./pages/ProductHospital'))
const ProductPharmacy       = lazy(() => import('./pages/ProductPharmacy'))
const CaseStudyRestaurant   = lazy(() => import('./pages/CaseStudyRestaurant'))
const CaseStudySchool       = lazy(() => import('./pages/CaseStudySchool'))
const Login                 = lazy(() => import('./pages/Login'))
const Signup                = lazy(() => import('./pages/Signup'))
const ForgotPassword        = lazy(() => import('./pages/ForgotPassword'))
const ResetPassword         = lazy(() => import('./pages/ResetPassword'))
const Account               = lazy(() => import('./pages/Account'))
const Dashboard             = lazy(() => import('./pages/Dashboard'))
const CostEstimator         = lazy(() => import('./pages/CostEstimator'))
const ProjectEstimator      = lazy(() => import('./pages/ProjectEstimator'))
const ROICalculator         = lazy(() => import('./pages/ROICalculator'))
const BusinessImpact        = lazy(() => import('./pages/BusinessImpact'))
const TimelineCalculator    = lazy(() => import('./pages/TimelineCalculator'))
const TimelineTool          = lazy(() => import('./pages/TimelineTool'))
const MaintenanceTool       = lazy(() => import('./pages/MaintenanceTool'))
const TechRecommender       = lazy(() => import('./pages/TechRecommender'))
const StackRecommender      = lazy(() => import('./pages/StackRecommender'))
const MaintenanceCalculator = lazy(() => import('./pages/MaintenanceCalculator'))
const AIVisibilityScore     = lazy(() => import('./pages/AIVisibilityScore'))
const ShareableResult       = lazy(() => import('./pages/ShareableResult'))
const QuoteView             = lazy(() => import('./pages/QuoteView'))
const SavedResults          = lazy(() => import('./pages/SavedResults'))
const PMDashboard           = lazy(() => import('./pages/pm/PMDashboard'))
const NewProject            = lazy(() => import('./pages/pm/NewProject'))
const ProjectDetail         = lazy(() => import('./pages/pm/ProjectDetail'))
const ClientView            = lazy(() => import('./pages/pm/ClientView'))
const JoinProject           = lazy(() => import('./pages/pm/JoinProject'))
const ReferralPage          = lazy(() => import('./pages/pm/ReferralPage'))
const InvoiceGenerator      = lazy(() => import('./pages/pm/InvoiceGenerator'))
const PublicShowcase        = lazy(() => import('./pages/pm/PublicShowcase'))
const VibeLevel              = lazy(() => import('./pages/VibeLevel'))
const PrivacyPolicy          = lazy(() => import('./pages/PrivacyPolicy'))
const TermsOfService         = lazy(() => import('./pages/TermsOfService'))
const CookiePolicy           = lazy(() => import('./pages/CookiePolicy'))
const RefundPolicy           = lazy(() => import('./pages/RefundPolicy'))
const NotificationPreferences = lazy(() => import('./pages/NotificationPreferences'))
const NotFound               = lazy(() => import('./pages/NotFound'))
const ServicePage            = lazy(() => import('./pages/ServicePage'))
const Services               = lazy(() => import('./pages/Services'))
const AdminDashboard         = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminToday             = lazy(() => import('./pages/admin/AdminToday'))
const AdminUsers             = lazy(() => import('./pages/admin/AdminUsers'))
const AdminBilling           = lazy(() => import('./pages/admin/AdminBilling'))
const AdminProfile           = lazy(() => import('./pages/admin/AdminProfile'))
const AdminAnalytics         = lazy(() => import('./pages/admin/AdminAnalytics'))
const AdminAnnouncements     = lazy(() => import('./pages/admin/AdminAnnouncements'))
const AdminEmail             = lazy(() => import('./pages/admin/AdminEmail'))
const AdminActivity          = lazy(() => import('./pages/admin/AdminActivity'))
const CrmLeads               = lazy(() => import('./pages/admin/crm/CrmLeads'))
const CrmClients             = lazy(() => import('./pages/admin/crm/CrmClients'))
const CrmClientDetail        = lazy(() => import('./pages/admin/crm/CrmClientDetail'))
const CrmDashboard           = lazy(() => import('./pages/admin/crm/CrmDashboard'))
const CrmProjects            = lazy(() => import('./pages/admin/crm/CrmProjects'))
const CrmPayments            = lazy(() => import('./pages/admin/crm/CrmPayments'))
const CrmMeetings            = lazy(() => import('./pages/admin/crm/CrmMeetings'))
const CrmDocuments           = lazy(() => import('./pages/admin/crm/CrmDocuments'))
const CrmDocTemplates        = lazy(() => import('./pages/admin/crm/CrmDocTemplates'))
const CrmFinances            = lazy(() => import('./pages/admin/crm/CrmFinances'))
const CrmDocEditor           = lazy(() => import('./pages/admin/crm/CrmDocEditor'))

function PMRedirect() {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen bg-black" />
  return <Navigate to={user ? '/pm/dashboard' : '/signup'} replace />
}

function RequireAuth({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen bg-black" />
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
      <AuthProvider>
        <RouteTracker />
        <CookieConsent />
        <SplashScreen />
        <ErrorBoundary>
          <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <Routes>
              <Route path="/"                        element={<Home3D />} />
              <Route path="/services"                element={<Services />} />
              <Route path="/services/ai-agents" element={<ServicePage slug="ai-agents" />} />
              <Route path="/services/ai-automation" element={<ServicePage slug="ai-automation" />} />
              <Route path="/services/ai-integration" element={<ServicePage slug="ai-integration" />} />
              <Route path="/services/ai-software-development" element={<ServicePage slug="ai-software-development" />} />
              <Route path="/services/ai-voice-agents" element={<ServicePage slug="ai-voice-agents" />} />
              <Route path="/about"                   element={<About />} />
              <Route path="/work"                    element={<Work />} />
              <Route path="/products"                element={<Products />} />
              <Route path="/blog"                    element={<Blog />} />
              <Route path="/blog/:slug"              element={<BlogPost />} />
              <Route path="/products/hospital-receptionist" element={<ProductReceptionist />} />
              <Route path="/products/harsha-farms"   element={<CaseStudyHarshaFarms />} />
              <Route path="/products/nivasa-ai"      element={<ProductNivasa />} />
              <Route path="/products/morsel"         element={<ProductMorsel />} />
              <Route path="/products/hospital-management-system"         element={<ProductHospital />} />
              <Route path="/products/pharmacy-management-system" element={<ProductPharmacy />} />
              <Route path="/products/restaurant-management-system" element={<CaseStudyRestaurant />} />
              <Route path="/products/school-management-system" element={<CaseStudySchool />} />
              <Route path="/work/jobly-solutions"    element={<CaseStudyJobly />} />
              <Route path="/work/iron-house-fitness" element={<CaseStudyIronHouse />} />
              <Route path="/login"                   element={<Login />} />
              <Route path="/signup"                  element={<Signup />} />
              <Route path="/forgot-password"         element={<ForgotPassword />} />
              <Route path="/reset-password"          element={<ResetPassword />} />
              <Route path="/account"                 element={<Account />} />
              <Route path="/dashboard"               element={<Dashboard />} />
              <Route path="/dashboard/cost-estimator"     element={<CostEstimator />} />
              <Route path="/dashboard/project-estimator"  element={<ProjectEstimator />} />
              <Route path="/tools/project-estimator"      element={<ProjectEstimator />} />
              <Route path="/dashboard/roi-calculator"      element={<ROICalculator />} />
              <Route path="/dashboard/business-impact"     element={<BusinessImpact />} />
              <Route path="/tools/business-impact"         element={<BusinessImpact />} />
              <Route path="/dashboard/timeline-calculator" element={<TimelineCalculator />} />
              <Route path="/dashboard/timeline"             element={<TimelineTool />} />
              <Route path="/tools/timeline"                 element={<TimelineTool />} />
              <Route path="/dashboard/maintenance"          element={<MaintenanceTool />} />
              <Route path="/tools/maintenance"              element={<MaintenanceTool />} />
              <Route path="/dashboard/tech-recommender"         element={<TechRecommender />} />
              <Route path="/dashboard/stack-recommender"      element={<StackRecommender />} />
              <Route path="/tools/stack-recommender"          element={<StackRecommender />} />
              <Route path="/dashboard/maintenance-calculator" element={<MaintenanceCalculator />} />
              <Route path="/dashboard/ai-visibility-score"    element={<AIVisibilityScore />} />
              <Route path="/tools/cost-estimator"             element={<CostEstimator />} />
              <Route path="/tools/roi-calculator"             element={<ROICalculator />} />
              <Route path="/tools/timeline-calculator"        element={<TimelineCalculator />} />
              <Route path="/tools/tech-recommender"           element={<TechRecommender />} />
              <Route path="/tools/maintenance-calculator"     element={<MaintenanceCalculator />} />
              <Route path="/tools/ai-visibility-score"        element={<AIVisibilityScore />} />
              <Route path="/r/:shareId"                    element={<ShareableResult />} />
              <Route path="/q/:token"                      element={<QuoteView />} />
              <Route path="/r-view/:shareId"               element={<ShareableResult />} />
              <Route path="/dashboard/saved"               element={<SavedResults />} />
              <Route path="/dashboard/notifications"       element={<NotificationPreferences />} />
              <Route path="/pm"                          element={<PMRedirect />} />
              <Route path="/pm/dashboard"               element={<PMDashboard />} />
              <Route path="/pm/projects/new"            element={<NewProject />} />
              <Route path="/pm/projects/:id"            element={<ProjectDetail />} />
              <Route path="/pm/share/:token"            element={<ClientView />} />
              <Route path="/pm/join/:projectId"         element={<JoinProject />} />
              <Route path="/pm/refer"                       element={<ReferralPage />} />
              <Route path="/pm/projects/:id/invoice"    element={<InvoiceGenerator />} />
              <Route path="/showcase/:token"            element={<PublicShowcase />} />
              <Route path="/vibelevel"               element={<VibeLevel />} />
              <Route path="/privacy"                 element={<PrivacyPolicy />} />
              <Route path="/terms"                   element={<TermsOfService />} />
              <Route path="/cookies"                 element={<CookiePolicy />} />
              <Route path="/refunds"                 element={<RefundPolicy />} />
              <Route path="/admin"                 element={<AdminGate><AdminToday /></AdminGate>} />
              <Route path="/admin/overview"        element={<AdminGate><AdminDashboard /></AdminGate>} />
              <Route path="/admin/users"         element={<AdminGate><AdminUsers /></AdminGate>} />
              <Route path="/admin/billing"       element={<AdminGate><AdminBilling /></AdminGate>} />
              <Route path="/admin/profile"       element={<AdminGate><AdminProfile /></AdminGate>} />
              <Route path="/admin/analytics"     element={<AdminGate><AdminAnalytics /></AdminGate>} />
              <Route path="/admin/announcements" element={<AdminGate><AdminAnnouncements /></AdminGate>} />
              <Route path="/admin/email"         element={<AdminGate><AdminEmail /></AdminGate>} />
              <Route path="/admin/activity"      element={<AdminGate><AdminActivity /></AdminGate>} />
              <Route path="/admin/crm"           element={<AdminGate><CrmDashboard /></AdminGate>} />
              <Route path="/admin/crm/projects"  element={<AdminGate><CrmProjects /></AdminGate>} />
              <Route path="/admin/crm/payments"  element={<AdminGate><CrmPayments /></AdminGate>} />
              <Route path="/admin/crm/meetings"  element={<AdminGate><CrmMeetings /></AdminGate>} />
              <Route path="/admin/crm/quotes"    element={<AdminGate><CrmDocuments /></AdminGate>} />
              <Route path="/admin/finances"      element={<AdminGate><CrmFinances /></AdminGate>} />
              <Route path="/admin/documents"     element={<AdminGate><CrmDocTemplates /></AdminGate>} />
              <Route path="/admin/documents/new" element={<AdminGate><CrmDocEditor /></AdminGate>} />
              <Route path="/admin/documents/:id" element={<AdminGate><CrmDocEditor /></AdminGate>} />
              <Route path="/admin/crm/leads"     element={<AdminGate><CrmLeads /></AdminGate>} />
              <Route path="/admin/crm/clients"   element={<AdminGate><CrmClients /></AdminGate>} />
              <Route path="/admin/crm/clients/:id" element={<AdminGate><CrmClientDetail /></AdminGate>} />
              <Route path="*"                        element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

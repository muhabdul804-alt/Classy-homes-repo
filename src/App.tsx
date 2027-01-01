import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import BuyerPage from '@/pages/BuyerPage';
import SellerPage from '@/pages/SellerPage';
import BuyerThankYouPage from '@/pages/BuyerThankYouPage';
import ServicesPage from '@/pages/ServicesPage';
import ContactPage from '@/pages/ContactPage';
import ContactAssessmentThankYouPage from '@/pages/ContactAssessmentThankYouPage';
import ContactAssessmentPage from '@/pages/ContactAssessmentPage';
import GdePage from '@/pages/GdePage';
import PropertyPage from '@/pages/PropertyPage';
import ThankYouPage from '@/pages/ThankYouPage';
import AdminAuthPage from '@/pages/admin/AdminAuthPage';
import AdminControlCenter from '@/pages/admin/AdminControlCenter';
import ManagerWorkspace from '@/pages/admin/ManagerWorkspace';
import NotFoundPage from '@/pages/NotFoundPage';
import PrivacyPolicyPage from '@/pages/PrivacyPolicyPage';
import TermsOfUsePage from '@/pages/TermsOfUsePage';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ConsentManager from '@/components/ConsentManager';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const location = useLocation();
  const publicRoute = !location.pathname.startsWith('/admin');
  return (
    <>
    <ScrollToTop />
    {publicRoute && <SiteHeader />}
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/terms-of-use" element={<TermsOfUsePage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/services/buyer-page" element={<BuyerPage />} />
      <Route path="/services/seller-page" element={<SellerPage />} />
      <Route path="/services/buyer-page/thank-you" element={<BuyerThankYouPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/contact/assessment/thank-you" element={<ContactAssessmentThankYouPage />} />
      <Route path="/contact/assessment" element={<ContactAssessmentPage />} />
      <Route path="/gde" element={<GdePage />} />
      <Route path="/gde/de-rawlings" element={<PropertyPage />} />
      <Route path="/thank-you" element={<ThankYouPage />} />
      {/* Legacy inspection confirmation URL remains a compatibility alias. */}
      <Route path="/gde/de-rawlings/thank-you" element={<Navigate to={{ pathname: "/thank-you", search: location.search, hash: location.hash }} replace />} />
      <Route path="/admin" element={<AdminAuthPage />} />
      <Route path="/admin/control-center" element={<AdminControlCenter />} />
      <Route path="/admin/manager" element={<ManagerWorkspace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    {publicRoute && <SiteFooter />}
    {publicRoute && <ConsentManager />}
    </>
  );
}

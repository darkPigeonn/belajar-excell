import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DocsLayout } from './components/DocsLayout';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ArticlePage } from './pages/ArticlePage';
import { XlTestPage } from './pages/XlTestPage';
import { BeChallengePage } from './pages/BeChallengePage';
import { PatternChallengePage } from './pages/PatternChallengePage';
import { MiniTaskPage } from './pages/MiniTaskPage';
import { MemberProductsPage } from './pages/MemberProductsPage';
import { MemberPortalPage } from './pages/MemberPortalPage';
import { MemberLoginPage } from './pages/MemberLoginPage';
import { MemberAuthGuard } from './components/MemberAuthGuard';
import { PricingPage } from './pages/PricingPage';
import { AdminPage } from './pages/AdminPage';
import { CmsProvider } from './store/cmsStore';
import {
  AboutPage,
  ContactPage,
  FaqsPage,
  ScreencastsPage,
  SupportPage,
} from './pages/SecondaryDocsPages';

export function App() {
  return (
    <CmsProvider>
      <BrowserRouter>
        <Routes>
          {/* Main eiDocs Master Two-Column Portal Shell */}
          <Route element={<DocsLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/docs/:categorySlug" element={<CategoryPage />} />
            <Route path="/artikel/:articleSlug" element={<ArticlePage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/screencasts" element={<ScreencastsPage />} />
            <Route path="/get-support" element={<SupportPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/pricing" element={<PricingPage />} />
          </Route>

          {/* Standalone Custom Excel-Green SaaS Platforms */}
          <Route path="/xl-test" element={<XlTestPage />} />
          <Route path="/be-challenge" element={<BeChallengePage />} />
          <Route path="/pattern-challenge" element={<PatternChallengePage />} />
          <Route path="/mini-task" element={<MiniTaskPage />} />
          <Route path="/member/products" element={<MemberProductsPage />} />
          <Route path="/member/login" element={<MemberLoginPage />} />
          <Route
            path="/member"
            element={
              <MemberAuthGuard>
                <MemberPortalPage />
              </MemberAuthGuard>
            }
          />

          {/* Admin CMS & LMS Dashboard */}
          <Route path="/admin" element={<AdminPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CmsProvider>
  );
}

export default App;

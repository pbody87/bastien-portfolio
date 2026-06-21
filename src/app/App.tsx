import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { HomePage } from './components/HomePage';
import { PortfolioPage } from './components/PortfolioPage';
import { ContactAboutPage } from './components/ContactAboutPage';
import { CaseStudyPage } from './components/CaseStudyPage';
import { CulturalBriefCaseStudy } from './components/CulturalBriefCaseStudy';
import { LeCayeBastienCaseStudy } from './components/LeCayeBastienCaseStudy';
import { MinimalistBrandCaseStudy } from './components/MinimalistBrandCaseStudy';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page - No Navigation */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Main Routes with Navigation */}
        <Route
          path="/home"
          element={
            <>
              <Navigation />
              <HomePage />
              <Footer />
            </>
          }
        />
        <Route
          path="/portfolio"
          element={
            <>
              <Navigation />
              <PortfolioPage />
              <Footer />
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <Navigation />
              <ContactAboutPage />
              <Footer />
            </>
          }
        />
        <Route
          path="/case-study/anju"
          element={
            <>
              <Navigation />
              <CaseStudyPage />
              <Footer />
            </>
          }
        />
        <Route
          path="/case-study/cultural-brief"
          element={
            <>
              <Navigation />
              <CulturalBriefCaseStudy />
              <Footer />
            </>
          }
        />
        <Route
          path="/case-study/le-caye-bastien"
          element={
            <>
              <Navigation />
              <LeCayeBastienCaseStudy />
              <Footer />
            </>
          }
        />
        <Route
          path="/case-study/cvtc"
          element={
            <>
              <Navigation />
              <MinimalistBrandCaseStudy />
              <Footer />
            </>
          }
        />

        {/* Catch all - redirect to landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
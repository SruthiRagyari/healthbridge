// ============================================
// App.jsx — Root Application Component
// Defines routing structure and global layout
// HealthBridge SDG 3 Application Entry
// ============================================

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppHeader from './components/layout/AppHeader.jsx';
import AppFooter from './components/layout/AppFooter.jsx';
import HomePage from './pages/HomePage.jsx';
import TriagePage from './pages/TriagePage.jsx';
import HospitalFinderPage from './pages/HospitalFinderPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import './index.css';

const App = () => {
  return (
    <BrowserRouter>
      <div className="app-root">
        <AppHeader />
        <main className="app-main">
          <Routes>
            <Route path="/"                 element={<HomePage />} />
            <Route path="/symptom-checker"  element={<TriagePage />} />
            <Route path="/hospital-finder"  element={<HospitalFinderPage />} />
            <Route path="/about"            element={<AboutPage />} />
          </Routes>
        </main>
        <AppFooter />
      </div>
    </BrowserRouter>
  );
};

export default App;

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './components/pages/HomePage';
import CarListingPage from './components/pages/CarListingPage';
import CarDetailPage from './components/pages/CarDetailPage';
import SellCarPage from './components/pages/SellCarPage';
import DashboardPage from './components/pages/DashboardPage';
import AIAssistant from './components/AIAssistant';

export default function App() {
  const [isAIOpen, setIsAIOpen] = useState(false);

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#0D0D0D] text-white">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/listings" element={<CarListingPage />} />
            <Route path="/car/:id" element={<CarDetailPage onOpenAI={() => setIsAIOpen(true)} />} />
            <Route path="/sell" element={<SellCarPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
          <Footer />
          <AIAssistant isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} onOpen={() => setIsAIOpen(true)} />
        </div>
      </Router>
    </AuthProvider>
  );
}
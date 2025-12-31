import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import SkillsExplorer from './pages/SkillsExplorer';
import SkillPage from './pages/SkillPage';
import Profile from './pages/Profile';
import AIAssistant from './components/AIAssistant';
import { UserProvider } from './context/UserContext';
import { PaymentProvider } from './context/PaymentContext';
import PaymentGate from './components/PaymentGate';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);
  const [isAIOpen, setIsAIOpen] = useState(false);

  const handleAuthenticated = (user: { name: string; email: string }) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <AuthPage onAuthenticated={handleAuthenticated} />;
  }

  return (
    <UserProvider>
      <PaymentProvider>
        <Router>
          <div className="min-h-screen bg-dark text-white">
            <PaymentGate />
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/skills" element={<SkillsExplorer />} />
                <Route path="/skill/:skillId" element={<SkillPage />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </main>
            <AIAssistant isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />

            {/* AI Assistant Toggle Button */}
            <button
              onClick={() => setIsAIOpen(true)}
              className="fixed bottom-6 right-6 bg-gradient-to-r from-accent-red to-teal hover:from-accent-red/90 hover:to-teal/90 text-white p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 z-40"
            >
              <div className="flex items-center gap-2">
                <img
                  src="/henosis-removebg-preview.png"
                  alt="Henosis AI"
                  className="w-8 h-8 object-contain"
                />
              </div>
            </button>
          </div>
        </Router>
      </PaymentProvider>
    </UserProvider>
  );
}

export default App;

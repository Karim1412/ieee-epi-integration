import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import ParticleBackground from './components/ui/ParticleBackground';
import Navbar from './components/ui/Navbar';
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';
import HubPage from './pages/HubPage';
import GamePage from './pages/GamePage';
import LeaderboardPage from './pages/LeaderboardPage';
import FinalPage from './pages/FinalPage';

function AppContent() {
  const { page, loading } = useApp();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 border-4 border-neon-blue/20 border-t-neon-blue rounded-full animate-spin" />
          <div className="font-mono text-sm text-neon-blue/60">INITIALIZING ARENA...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <ParticleBackground />
      <div className="scan-line" />
      {page !== 'landing' && <Navbar />}
      <main className="relative z-10">
        {page === 'landing' && <LandingPage />}
        {page === 'register' && <RegisterPage />}
        {page === 'hub' && <HubPage />}
        {page === 'game' && <GamePage />}
        {page === 'leaderboard' && <LeaderboardPage />}
        {page === 'final' && <FinalPage />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

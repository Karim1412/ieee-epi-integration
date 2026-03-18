import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { storage } from '../utils/storage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [currentDay, setCurrentDay] = useState(1);
  const [page, setPage] = useState('landing'); // landing, register, hub, game, leaderboard, final
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [loading, setLoading] = useState(true);

  const refreshData = useCallback(() => {
    const lb = storage.getLeaderboard();
    setLeaderboard(lb);
    const day = storage.getCurrentDay();
    setCurrentDay(day);
  }, []);

  useEffect(() => {
    const user = storage.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setPage('hub');
    }
    refreshData();
    setLoading(false);
  }, [refreshData]);

  const register = (userData) => {
    const user = storage.setCurrentUser(userData);
    setCurrentUser(user);
    refreshData();
    setPage('hub');
  };

  const submitScore = (challengeId, score) => {
    const updated = storage.submitScore(challengeId, score);
    if (updated) {
      setCurrentUser(updated);
      refreshData();
    }
    return updated;
  };

  const logout = () => {
    storage.logout();
    setCurrentUser(null);
    setPage('landing');
  };

  const goToGame = (challenge) => {
    setActiveChallenge(challenge);
    setPage('game');
  };

  const goToHub = () => {
    setActiveChallenge(null);
    setPage('hub');
    refreshData();
  };

  const advanceDay = () => {
    const newDay = Math.min(currentDay + 1, 4);
    storage.setCurrentDay(newDay);
    setCurrentDay(newDay);
  };

  return (
    <AppContext.Provider value={{
      currentUser, leaderboard, currentDay, page, activeChallenge,
      soundEnabled, loading,
      register, submitScore, logout, goToGame, goToHub,
      setPage, setSoundEnabled, refreshData, advanceDay
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);

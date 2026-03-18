import { DEMO_PLAYERS } from '../data/gameData';

const STORAGE_KEY = 'ieee_epi_challenge_data';

const getInitialState = () => {
  const today = new Date();
  return {
    users: DEMO_PLAYERS.map(p => ({
      ...p,
      total: p.scores.reduce((a, b) => a + b, 0),
      completedChallenges: p.scores.map((_, i) => i)
    })),
    currentUser: null,
    currentDay: 1, // In production, calculate from start date
    startDate: today.toISOString(),
    lastUpdated: today.toISOString()
  };
};

export const storage = {
  getData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getInitialState();
      return JSON.parse(raw);
    } catch {
      return getInitialState();
    }
  },

  saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        ...data,
        lastUpdated: new Date().toISOString()
      }));
    } catch (e) {
      console.error('Storage error:', e);
    }
  },

  getCurrentUser() {
    const data = this.getData();
    return data.currentUser;
  },

  setCurrentUser(user) {
    const data = this.getData();
    // Check if user already exists
    const existingIdx = data.users.findIndex(u =>
      u.name.toLowerCase() === user.name.toLowerCase() ||
      (user.ieeeId && u.ieeeId === user.ieeeId)
    );

    if (existingIdx >= 0) {
      data.currentUser = data.users[existingIdx];
    } else {
      const newUser = {
        id: `user_${Date.now()}`,
        name: user.name,
        ieeeId: user.ieeeId || null,
        scores: [],
        badges: [],
        completedChallenges: [],
        total: 0,
        avatar: null,
        joinedAt: new Date().toISOString()
      };
      data.users.push(newUser);
      data.currentUser = newUser;
    }
    this.saveData(data);
    return data.currentUser;
  },

  submitScore(challengeId, score) {
    const data = this.getData();
    if (!data.currentUser) return null;

    // Find and update user
    const userIdx = data.users.findIndex(u => u.id === data.currentUser.id);
    if (userIdx < 0) return null;

    const user = data.users[userIdx];

    // Only allow submitting once per challenge
    if (user.completedChallenges.includes(challengeId - 1)) return user;

    user.scores[challengeId - 1] = score;
    user.completedChallenges.push(challengeId - 1);
    user.total = user.scores.reduce((a, b) => (a || 0) + (b || 0), 0);

    data.users[userIdx] = user;
    data.currentUser = user;
    this.saveData(data);
    return user;
  },

  getLeaderboard() {
    const data = this.getData();
    return data.users
      .map(u => ({
        ...u,
        total: u.scores.reduce((a, b) => (a || 0) + (b || 0), 0)
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 20);
  },

  getCurrentDay() {
    const data = this.getData();
    // For demo: allow all challenges, cycle through days
    return Math.min(data.currentDay || 1, 4);
  },

  setCurrentDay(day) {
    const data = this.getData();
    data.currentDay = day;
    this.saveData(data);
  },

  logout() {
    const data = this.getData();
    data.currentUser = null;
    this.saveData(data);
  },

  reset() {
    localStorage.removeItem(STORAGE_KEY);
  }
};

import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CHALLENGES } from '../../data/gameData';
import { sound } from '../../utils/sounds';

function CountdownTimer({ targetDay }) {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const next = new Date(now);
      next.setDate(next.getDate() + 1);
      next.setHours(0, 0, 0, 0);
      const diff = Math.max(0, next - now);
      setTime({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000)
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-2 font-mono text-sm">
      {[time.h, time.m, time.s].map((val, i) => (
        <React.Fragment key={i}>
          <div className="bg-dark-700 border border-neon-blue/20 rounded px-2 py-1 min-w-[2.5rem] text-center text-neon-blue font-bold">
            {String(val).padStart(2, '0')}
          </div>
          {i < 2 && <span className="text-neon-blue/50">:</span>}
        </React.Fragment>
      ))}
    </div>
  );
}

export default function HubPage() {
  const { currentUser, currentDay, goToGame, setPage, leaderboard, advanceDay } = useApp();
  const completedIds = currentUser?.completedChallenges || [];

  const userRank = leaderboard.findIndex(u => u.id === currentUser?.id) + 1;
  const progressPct = (completedIds.length / CHALLENGES.length) * 100;

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 relative">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-30" />
      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-white">
              WELCOME, <span className="text-neon-blue">{currentUser?.name?.toUpperCase()}</span>
            </h1>
            <p className="font-body text-gray-400 mt-1">Your mission awaits. Choose a challenge.</p>
          </div>
          {userRank > 0 && (
            <div className="glass rounded-xl px-5 py-3 border border-neon-blue/20 text-center">
              <div className="font-mono text-xs text-gray-500">YOUR RANK</div>
              <div className={`font-display text-3xl font-black ${userRank === 1 ? 'rank-gold' : userRank === 2 ? 'rank-silver' : userRank === 3 ? 'rank-bronze' : 'text-neon-blue'}`}>
                #{userRank}
              </div>
              <div className="font-mono text-xs text-neon-blue">{currentUser?.total || 0} PTS</div>
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="glass rounded-xl p-4 border border-neon-blue/10 mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="font-body font-semibold text-sm text-gray-300">
              Challenge Progress
            </span>
            <span className="font-mono text-sm text-neon-blue">
              {completedIds.length}/{CHALLENGES.length}
            </span>
          </div>
          <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full transition-all duration-700"
              style={{ width: `${progressPct}%`, boxShadow: '0 0 8px #00d4ff' }}
            />
          </div>
          <div className="flex justify-between mt-2">
            {CHALLENGES.map((c, i) => (
              <div key={c.id} className="flex flex-col items-center gap-1">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs transition-all ${
                  completedIds.includes(i) ? 'bg-neon-green/20 border-neon-green text-neon-green' : 'border-gray-700 text-gray-600'
                }`}>
                  {completedIds.includes(i) ? '✓' : i + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {CHALLENGES.map((challenge) => {
            const isUnlocked = challenge.day <= currentDay;
            const isCompleted = completedIds.includes(challenge.id - 1);
            const score = currentUser?.scores?.[challenge.id - 1] || 0;

            return (
              <ChallengeCard
                key={challenge.id}
                challenge={challenge}
                isUnlocked={isUnlocked}
                isCompleted={isCompleted}
                score={score}
                onPlay={() => goToGame(challenge)}
              />
            );
          })}
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Next Challenge Countdown */}
          {currentDay < 4 && (
            <div className="glass rounded-xl p-5 border border-neon-blue/10">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">⏱️</span>
                <div>
                  <div className="font-display text-sm font-bold text-white">NEXT CHALLENGE</div>
                  <div className="font-mono text-xs text-gray-500">Day {currentDay + 1} unlocks in</div>
                </div>
              </div>
              <CountdownTimer targetDay={currentDay + 1} />
              {/* Demo advance button */}
              <button
                onClick={() => { sound.click(); advanceDay(); }}
                className="mt-3 text-xs text-gray-600 hover:text-neon-blue transition-colors font-mono"
              >
                [DEMO: Advance to next day →]
              </button>
            </div>
          )}

          {/* Leaderboard peek */}
          <div
            className="glass rounded-xl p-5 border border-neon-blue/10 cursor-pointer hover:border-neon-blue/30 transition-all"
            onClick={() => { sound.click(); setPage('leaderboard'); }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="font-display text-sm font-bold text-white">TOP PLAYERS</div>
              <span className="text-xs text-neon-blue font-mono">VIEW ALL →</span>
            </div>
            <div className="space-y-2">
              {leaderboard.slice(0, 3).map((player, i) => (
                <div key={player.id} className="flex items-center gap-3">
                  <span className={`font-display font-black text-sm w-6 ${i === 0 ? 'rank-gold' : i === 1 ? 'rank-silver' : 'rank-bronze'}`}>
                    #{i + 1}
                  </span>
                  <span className="font-body text-sm text-gray-300 flex-1 truncate">{player.name}</span>
                  <span className="font-mono text-xs text-neon-blue">{player.total} pts</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChallengeCard({ challenge, isUnlocked, isCompleted, score, onPlay }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`glass rounded-xl p-5 border transition-all duration-300 relative overflow-hidden card-3d ${
        isUnlocked
          ? 'border-opacity-30 cursor-pointer'
          : 'border-gray-800/50 opacity-50 cursor-not-allowed'
      }`}
      style={{
        borderColor: isUnlocked ? challenge.color + '40' : undefined,
        boxShadow: hovered && isUnlocked ? `0 0 25px ${challenge.color}20` : undefined
      }}
      onMouseEnter={() => { setHovered(true); if (isUnlocked) sound.tick(); }}
      onMouseLeave={() => setHovered(false)}
      onClick={() => { if (isUnlocked) { sound.click(); onPlay(); } }}
    >
      {/* Completed overlay */}
      {isCompleted && (
        <div
          className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold"
          style={{ background: challenge.colorDark, color: challenge.color, border: `1px solid ${challenge.color}60` }}
        >
          ✓
        </div>
      )}

      {/* Locked overlay */}
      {!isUnlocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-dark-900/60 rounded-xl z-10">
          <div className="text-center">
            <div className="text-3xl mb-1">🔒</div>
            <div className="font-mono text-xs text-gray-500">DAY {challenge.day}</div>
          </div>
        </div>
      )}

      {/* Glow corner */}
      <div
        className="absolute -top-10 -right-10 w-24 h-24 rounded-full opacity-20"
        style={{ background: `radial-gradient(circle, ${challenge.color}, transparent)` }}
      />

      <div className="text-4xl mb-3">{challenge.icon}</div>
      <div className="font-display text-sm font-bold text-white mb-1">
        DAY {challenge.day}
      </div>
      <div
        className="font-display text-lg font-black mb-2"
        style={{ color: challenge.color }}
      >
        {challenge.title}
      </div>
      <p className="font-body text-xs text-gray-500 mb-4 leading-relaxed">
        {challenge.description}
      </p>

      {isCompleted ? (
        <div className="text-center">
          <div className="font-mono text-xs text-gray-500">YOUR SCORE</div>
          <div className="font-display text-2xl font-black" style={{ color: challenge.color }}>
            {score} pts
          </div>
        </div>
      ) : isUnlocked ? (
        <div
          className="w-full py-2 font-display font-bold text-sm text-center rounded glow-btn transition-all"
          style={{
            background: `${challenge.color}20`,
            border: `1px solid ${challenge.color}50`,
            color: challenge.color,
            boxShadow: hovered ? `0 0 15px ${challenge.color}30` : 'none'
          }}
        >
          PLAY NOW →
        </div>
      ) : null}
    </div>
  );
}

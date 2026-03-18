import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CHALLENGES } from '../../data/gameData';

const RANK_STYLES = {
  0: { icon: '🥇', class: 'rank-gold', bg: 'rgba(255,215,0,0.08)', border: 'rgba(255,215,0,0.3)' },
  1: { icon: '🥈', class: 'rank-silver', bg: 'rgba(192,192,192,0.08)', border: 'rgba(192,192,192,0.3)' },
  2: { icon: '🥉', class: 'rank-bronze', bg: 'rgba(205,127,50,0.08)', border: 'rgba(205,127,50,0.3)' },
};

export default function LeaderboardPage() {
  const { leaderboard, currentUser, setPage } = useApp();
  const [hoveredId, setHoveredId] = useState(null);

  const userRank = leaderboard.findIndex(u => u.id === currentUser?.id);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 relative">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-20" />
      <div className="max-w-4xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="font-mono text-neon-blue/60 text-xs mb-2 tracking-widest">GLOBAL RANKINGS</div>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white mb-2">
            LEADER<span className="text-neon-blue">BOARD</span>
          </h1>
          <p className="font-body text-gray-500">Updated in real-time · Top 20 competitors</p>
        </div>

        {/* Top 3 Podium */}
        <div className="flex items-end justify-center gap-3 mb-10">
          {[1, 0, 2].map(idx => {
            const player = leaderboard[idx];
            if (!player) return null;
            const heights = [80, 110, 60];
            const displayIdx = [1, 0, 2].indexOf(idx);
            return (
              <div key={player.id} className="flex flex-col items-center gap-2">
                <div className="font-body text-sm font-semibold text-gray-300 max-w-[80px] text-center truncate">
                  {player.name.split(' ')[0]}
                </div>
                <div className="font-display text-xl font-black" style={{ color: idx === 0 ? '#ffd700' : idx === 1 ? '#c0c0c0' : '#cd7f32' }}>
                  {player.total}
                </div>
                <div
                  className="w-20 rounded-t-lg flex items-start justify-center pt-3 border border-white/10"
                  style={{
                    height: heights[displayIdx],
                    background: `linear-gradient(180deg, ${idx === 0 ? 'rgba(255,215,0,0.15)' : idx === 1 ? 'rgba(192,192,192,0.1)' : 'rgba(205,127,50,0.1)'}, transparent)`
                  }}
                >
                  <span className="text-2xl">{RANK_STYLES[idx]?.icon}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full leaderboard */}
        <div className="space-y-2">
          {leaderboard.map((player, i) => {
            const isCurrentUser = player.id === currentUser?.id;
            const rankStyle = RANK_STYLES[i];

            return (
              <div
                key={player.id}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl border transition-all duration-200 ${
                  isCurrentUser ? 'border-neon-blue/50' : ''
                }`}
                style={{
                  background: isCurrentUser ? 'rgba(0,212,255,0.08)' : rankStyle ? rankStyle.bg : 'rgba(13,21,40,0.6)',
                  borderColor: isCurrentUser ? undefined : rankStyle ? rankStyle.border : hoveredId === player.id ? 'rgba(0,212,255,0.2)' : 'rgba(255,255,255,0.05)',
                  boxShadow: isCurrentUser ? '0 0 20px rgba(0,212,255,0.15)' : undefined
                }}
                onMouseEnter={() => setHoveredId(player.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Rank */}
                <div className={`w-8 font-display font-black text-lg text-right ${rankStyle ? rankStyle.class : 'text-gray-500'}`}>
                  {i < 3 ? rankStyle.icon : `#${i + 1}`}
                </div>

                {/* Avatar placeholder */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-display font-black text-sm flex-shrink-0"
                  style={{
                    background: `hsl(${(player.name.charCodeAt(0) * 137) % 360}, 60%, 25%)`,
                    border: `1px solid hsl(${(player.name.charCodeAt(0) * 137) % 360}, 60%, 40%)`
                  }}
                >
                  {player.name[0].toUpperCase()}
                </div>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <div className={`font-body font-semibold truncate ${isCurrentUser ? 'text-neon-blue' : 'text-white'}`}>
                    {player.name}
                    {isCurrentUser && <span className="ml-2 text-xs bg-neon-blue/20 text-neon-blue px-1.5 py-0.5 rounded font-mono">YOU</span>}
                  </div>
                  {/* Challenge badges */}
                  <div className="flex gap-1 mt-0.5">
                    {CHALLENGES.map((c, ci) => (
                      <div
                        key={ci}
                        className={`w-4 h-4 rounded-sm flex items-center justify-center text-[9px] ${
                          player.scores?.[ci] ? 'opacity-100' : 'opacity-20'
                        }`}
                        style={{ background: player.scores?.[ci] ? c.colorDark : 'rgba(255,255,255,0.05)' }}
                        title={c.title}
                      >
                        {c.icon}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Score breakdown (hidden on mobile) */}
                <div className="hidden sm:flex gap-2">
                  {CHALLENGES.map((c, ci) => (
                    <div
                      key={ci}
                      className="w-12 text-center font-mono text-xs"
                      style={{ color: player.scores?.[ci] ? c.color : '#374151' }}
                    >
                      {player.scores?.[ci] || '-'}
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="text-right">
                  <div className={`font-display font-black text-lg ${rankStyle ? rankStyle.class : isCurrentUser ? 'text-neon-blue' : 'text-white'}`}>
                    {player.total}
                  </div>
                  <div className="font-mono text-[10px] text-gray-600">PTS</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* User not in top 20 */}
        {currentUser && userRank < 0 && (
          <div className="mt-4 px-4 py-3 glass rounded-xl border border-neon-blue/20 text-center">
            <p className="font-body text-gray-400 text-sm">
              You haven't scored yet. <button onClick={() => setPage('hub')} className="text-neon-blue hover:underline">Play a challenge!</button>
            </p>
          </div>
        )}

        {/* Column headers */}
        <div className="hidden sm:flex items-center gap-4 px-4 mt-4 text-[10px] font-mono text-gray-700">
          <div className="w-8" />
          <div className="w-9" />
          <div className="flex-1">PLAYER</div>
          <div className="flex gap-2">
            {CHALLENGES.map(c => (
              <div key={c.id} className="w-12 text-center">{c.icon} D{c.day}</div>
            ))}
          </div>
          <div className="w-16 text-right">TOTAL</div>
        </div>
      </div>
    </div>
  );
}

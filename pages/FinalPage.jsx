import React, { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { sound } from '../../utils/sounds';
import { fireConfetti } from '../../utils/confetti';
import { CHALLENGES } from '../../data/gameData';

const BENEFITS = [
  { icon: '🌐', title: 'Global Network', desc: 'Connect with 400,000+ engineers, researchers, and innovators worldwide. Your next opportunity is one handshake away.' },
  { icon: '📚', title: 'IEEE Xplore', desc: 'Unlock 5 million+ research papers, standards, and technical articles — the world\'s largest technical library.' },
  { icon: '🏆', title: 'Competitions', desc: 'Compete in global IEEE-sponsored hackathons, robotics challenges, and student competitions.' },
  { icon: '🎤', title: '1,800+ Conferences', desc: 'Present research, attend workshops, and meet industry leaders at IEEE\'s massive conference network.' },
  { icon: '🚀', title: 'Career Boost', desc: 'IEEE membership on your CV signals technical excellence to top employers in every engineering field.' },
  { icon: '🤝', title: 'Leadership', desc: 'Lead projects, organize events, build soft skills — become the engineer who also leads.' },
];

export default function FinalPage() {
  const { currentUser, leaderboard, setPage } = useApp();
  const champion = leaderboard[0];
  const isChampion = champion?.id === currentUser?.id;
  const fired = useRef(false);

  useEffect(() => {
    if (!fired.current) {
      fired.current = true;
      if (isChampion) { fireConfetti(6000); sound.levelUp(); }
    }
  }, [isChampion]);

  return (
    <div className="min-h-screen pt-20 pb-20 px-4 relative">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-20" />
      <div className="max-w-5xl mx-auto relative z-10 space-y-20">

        {champion && (
          <div className="text-center">
            <div className="font-mono text-xs text-neon-blue/60 tracking-widest mb-3">ARENA CHAMPION</div>
            <div className="inline-block glass rounded-3xl px-10 py-8 border border-yellow-400/30" style={{boxShadow:'0 0 60px rgba(255,215,0,0.1)'}}>
              <div className="text-6xl mb-3">👑</div>
              <div className="font-display text-4xl sm:text-5xl font-black rank-gold">{champion.name}</div>
              <div className="font-display text-2xl text-white mt-2">{champion.total} <span className="text-gray-500 text-lg">points</span></div>
              {isChampion && (
                <div className="mt-4 px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full inline-block">
                  <span className="font-mono text-sm text-yellow-400">That's you! Congratulations!</span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="text-center">
          <div className="font-mono text-xs text-neon-blue/60 tracking-widest mb-3">YOUR FUTURE STARTS HERE</div>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-4">
            WHY <span className="text-neon-blue">IEEE</span>?
          </h2>
          <p className="font-body text-lg text-gray-400 max-w-xl mx-auto">
            Being active in IEEE is about becoming the best version of yourself as an engineer and leader.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BENEFITS.map((b, i) => (
            <div key={i} className="glass rounded-2xl p-6 border border-neon-blue/10 hover:border-neon-blue/30 transition-all card-3d group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{b.icon}</div>
              <h3 className="font-display text-lg font-bold text-white mb-2">{b.title}</h3>
              <p className="font-body text-sm text-gray-400 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="relative inline-block w-full max-w-3xl">
            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 via-neon-purple/20 to-neon-blue/20 rounded-3xl blur-xl" />
            <div className="relative glass rounded-3xl p-10 border border-neon-blue/20">
              <div className="text-5xl mb-6">🚀</div>
              <blockquote className="font-display text-2xl sm:text-3xl font-black text-white leading-snug mb-4">
                "IEEE is not just a club.
                <span className="text-neon-blue"> It's a launchpad </span>
                for your future. Stay active.
                <span className="text-neon-green"> Stay ahead.</span>"
              </blockquote>
              <div className="font-mono text-sm text-gray-500">— IEEE EPI Student Branch</div>
            </div>
          </div>
        </div>

        <div className="text-center flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => { sound.click(); setPage('hub'); }}
            className="px-8 py-4 font-display font-bold text-dark-900 bg-neon-blue rounded-xl glow-btn"
            style={{boxShadow:'0 0 25px #00d4ff50'}}>
            BACK TO ARENA
          </button>
          <button onClick={() => { sound.click(); setPage('leaderboard'); }}
            className="px-8 py-4 font-display font-bold text-neon-blue border border-neon-blue/40 rounded-xl hover:bg-neon-blue/10 transition-all">
            VIEW LEADERBOARD
          </button>
        </div>

        <div>
          <div className="text-center mb-6">
            <div className="font-mono text-xs text-gray-500 tracking-widest">YOUR CHALLENGE JOURNEY</div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CHALLENGES.map(c => {
              const score = currentUser?.scores?.[c.id - 1];
              return (
                <div key={c.id} className="glass rounded-xl p-4 border text-center transition-all"
                  style={{borderColor: score ? c.color + '40' : '#ffffff10'}}>
                  <div className="text-3xl mb-2">{c.icon}</div>
                  <div className="font-display text-xs font-bold mb-1" style={{color: score ? c.color : '#4b5563'}}>{c.title}</div>
                  {score ? (
                    <div className="font-mono text-sm font-bold" style={{color: c.color}}>{score} pts</div>
                  ) : (
                    <div className="font-mono text-xs text-gray-700">Not played</div>
                  )}
                </div>
              );
            })}
          </div>
          {currentUser && (
            <div className="text-center mt-4">
              <span className="font-mono text-sm text-gray-500">Total: </span>
              <span className="font-display text-xl font-black text-neon-blue">{currentUser.total || 0} pts</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

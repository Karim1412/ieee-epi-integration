import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sound } from '../../utils/sounds';

const TITLE_CHARS = "IEEE EPI CHALLENGE ARENA".split('');

export default function LandingPage() {
  const { setPage } = useApp();
  const [revealed, setRevealed] = useState(0);
  const [subVisible, setSubVisible] = useState(false);
  const [btnsVisible, setBtnsVisible] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setRevealed(i);
      if (i >= TITLE_CHARS.length) {
        clearInterval(interval);
        setTimeout(() => setSubVisible(true), 200);
        setTimeout(() => setBtnsVisible(true), 600);
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  const handleJoin = () => {
    sound.levelUp();
    setPage('register');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Animated rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[300, 500, 700, 900].map((size, i) => (
          <div
            key={size}
            className="absolute rounded-full border border-neon-blue/10"
            style={{
              width: size, height: size,
              animation: `spin ${8 + i * 4}s linear infinite`,
              animationDirection: i % 2 === 0 ? 'normal' : 'reverse',
              borderStyle: i % 2 === 0 ? 'solid' : 'dashed'
            }}
          />
        ))}
      </div>

      {/* Hex grid background */}
      <div className="absolute inset-0 bg-hex-pattern opacity-30 pointer-events-none" />

      {/* IEEE Logo Badge */}
      <div className="relative mb-8">
        <div className="w-24 h-24 mx-auto relative">
          <div className="absolute inset-0 bg-neon-blue/10 rounded-full animate-pulse-glow" />
          <div className="absolute inset-2 bg-dark-800 rounded-full border-2 border-neon-blue/40 flex items-center justify-center">
            <div className="text-center">
              <div className="font-display text-xl font-black text-neon-blue leading-none">EPI</div>
              <div className="font-mono text-[9px] text-neon-blue/60 leading-none">IEEE</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Title */}
      <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-black text-center mb-4 leading-tight">
        {TITLE_CHARS.map((char, i) => (
          <span
            key={i}
            className={`inline-block transition-all duration-200 ${
              i < revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            } ${char === ' ' ? 'w-3 md:w-5' : ''} ${
              ['I','E','E','E'].includes(char) && i < 4 ? 'text-neon-blue' :
              char === 'C' || char === 'H' ? 'text-neon-purple' :
              'text-white'
            }`}
          >
            {char}
          </span>
        ))}
      </h1>

      {/* Subtitle */}
      <div className={`transition-all duration-700 ${subVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <p className="font-body text-lg sm:text-xl text-gray-400 text-center mb-2 max-w-xl">
          Compete. Level up. <span className="text-neon-green font-semibold">Prove your worth.</span>
        </p>
        <p className="font-mono text-sm text-neon-blue/60 text-center mb-10">
          4 DAYS · 4 CHALLENGES · 1 CHAMPION
        </p>
      </div>

      {/* CTA Buttons */}
      <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 ${btnsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <button
          onClick={handleJoin}
          className="group relative px-10 py-4 font-display font-bold text-lg text-dark-900 bg-neon-blue rounded overflow-hidden glow-btn"
          style={{ boxShadow: '0 0 30px #00d4ff60' }}
        >
          <span className="relative z-10">ENTER ARENA</span>
          <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
        </button>
        <button
          onClick={() => { sound.click(); setPage('leaderboard'); }}
          className="px-10 py-4 font-display font-bold text-lg text-neon-blue border border-neon-blue/50 rounded hover:bg-neon-blue/10 transition-all glow-btn"
        >
          LEADERBOARD
        </button>
      </div>

      {/* Stats bar */}
      <div className={`mt-16 flex gap-8 sm:gap-16 transition-all duration-700 delay-300 ${btnsVisible ? 'opacity-100' : 'opacity-0'}`}>
        {[
          { value: '4', label: 'Challenges' },
          { value: '400', label: 'Points Max' },
          { value: '∞', label: 'Glory' },
        ].map(({ value, label }) => (
          <div key={label} className="text-center">
            <div className="font-display text-2xl sm:text-3xl font-black text-neon-blue">{value}</div>
            <div className="font-mono text-xs text-gray-500 uppercase">{label}</div>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-gray-600 flex flex-col items-center gap-2">
        <span>SCROLL TO EXPLORE</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent animate-bounce" />
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

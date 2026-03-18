import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sound } from '../../utils/sounds';

export default function Navbar() {
  const { currentUser, page, setPage, logout, soundEnabled, setSoundEnabled } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = (target) => {
    sound.click();
    setPage(target);
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-neon-blue/20">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => nav(currentUser ? 'hub' : 'landing')}
        >
          <div className="relative w-9 h-9">
            <div className="absolute inset-0 bg-neon-blue/20 rounded border border-neon-blue/50 animate-pulse-glow" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-xs font-black text-neon-blue">EPI</span>
            </div>
          </div>
          <div>
            <div className="font-display text-sm font-bold text-white leading-none">
              IEEE <span className="text-neon-blue">EPI</span>
            </div>
            <div className="font-mono text-[10px] text-gray-500 leading-none">CHALLENGE ARENA</div>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {currentUser && (
            <>
              <NavBtn onClick={() => nav('hub')}>Hub</NavBtn>
              <NavBtn onClick={() => nav('leaderboard')}>Leaderboard</NavBtn>
              <NavBtn onClick={() => nav('final')}>About IEEE</NavBtn>
            </>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Sound toggle */}
          <button
            onClick={() => { setSoundEnabled(!soundEnabled); sound.click(); }}
            className="w-9 h-9 flex items-center justify-center glass rounded border border-white/10 hover:border-neon-blue/40 transition-all text-lg"
            title={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>

          {/* User info */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              <div className="hidden sm:block text-right">
                <div className="text-sm font-semibold text-white">{currentUser.name}</div>
                <div className="text-xs text-neon-blue font-mono">{currentUser.total || 0} pts</div>
              </div>
              <button
                onClick={() => { sound.click(); logout(); }}
                className="px-3 py-1.5 text-xs font-body font-semibold glass rounded border border-red-500/30 text-red-400 hover:border-red-500/60 hover:text-red-300 transition-all"
              >
                Exit
              </button>
            </div>
          ) : (
            <button
              onClick={() => nav('register')}
              className="px-4 py-1.5 text-sm font-display font-bold bg-neon-blue/20 border border-neon-blue/50 text-neon-blue rounded hover:bg-neon-blue/30 transition-all glow-btn"
            >
              JOIN
            </button>
          )}

          {/* Mobile menu */}
          {currentUser && (
            <button
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className={`block w-5 h-0.5 bg-neon-blue transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-neon-blue transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-neon-blue transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-neon-blue/10 px-4 py-3 flex flex-col gap-2">
          <NavBtn onClick={() => nav('hub')}>Hub</NavBtn>
          <NavBtn onClick={() => nav('leaderboard')}>Leaderboard</NavBtn>
          <NavBtn onClick={() => nav('final')}>About IEEE</NavBtn>
        </div>
      )}
    </nav>
  );
}

function NavBtn({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="font-body font-semibold text-sm text-gray-300 hover:text-neon-blue transition-colors relative group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-px bg-neon-blue group-hover:w-full transition-all duration-300" />
    </button>
  );
}

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sound } from '../../utils/sounds';

export default function RegisterPage() {
  const { register, setPage } = useApp();
  const [name, setName] = useState('');
  const [ieeeId, setIeeeId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter a valid name (at least 2 characters)');
      sound.fail();
      return;
    }
    setLoading(true);
    sound.levelUp();
    setTimeout(() => {
      register({ name: name.trim(), ieeeId: ieeeId.trim() });
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-50" />

      <div className="w-full max-w-md relative z-10">
        {/* Back button */}
        <button
          onClick={() => { sound.click(); setPage('landing'); }}
          className="mb-6 flex items-center gap-2 text-gray-400 hover:text-neon-blue transition-colors font-body"
        >
          <span>←</span> Back to Arena
        </button>

        {/* Card */}
        <div className="glass rounded-2xl p-8 border border-neon-blue/20"
          style={{ boxShadow: '0 0 40px rgba(0,212,255,0.08)' }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 relative">
              <div className="absolute inset-0 bg-neon-blue/20 rounded-full" />
              <div className="absolute inset-0 flex items-center justify-center text-3xl">👤</div>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              JOIN THE <span className="text-neon-blue">ARENA</span>
            </h2>
            <p className="font-body text-gray-400 mt-2 text-sm">
              Enter your details to start competing
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-body font-semibold text-sm text-gray-300 mb-2">
                YOUR NAME <span className="text-neon-blue">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={e => { setName(e.target.value); setError(''); }}
                placeholder="e.g. Amine Trabelsi"
                className="w-full px-4 py-3 bg-dark-700 border border-neon-blue/20 rounded-lg text-white placeholder-gray-600 font-body focus:outline-none focus:border-neon-blue/60 focus:shadow-[0_0_15px_rgba(0,212,255,0.15)] transition-all"
                autoFocus
              />
            </div>

            <div>
              <label className="block font-body font-semibold text-sm text-gray-300 mb-2">
                IEEE ID <span className="text-gray-600">(Optional)</span>
              </label>
              <input
                type="text"
                value={ieeeId}
                onChange={e => setIeeeId(e.target.value)}
                placeholder="e.g. 12345678"
                className="w-full px-4 py-3 bg-dark-700 border border-neon-blue/20 rounded-lg text-white placeholder-gray-600 font-body font-mono focus:outline-none focus:border-neon-blue/60 focus:shadow-[0_0_15px_rgba(0,212,255,0.15)] transition-all"
              />
              <p className="mt-1.5 text-xs text-gray-600 font-mono">
                Enter your IEEE membership ID if you have one
              </p>
            </div>

            {error && (
              <div className="px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm font-body">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 font-display font-bold text-lg text-dark-900 bg-neon-blue rounded-lg glow-btn disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              style={{ boxShadow: '0 0 20px #00d4ff40' }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-dark-900/40 border-t-dark-900 rounded-full animate-spin" />
                  INITIALIZING...
                </span>
              ) : 'ENTER ARENA →'}
            </button>
          </form>

          {/* Info */}
          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <p className="text-xs text-gray-600 font-mono">
              No password needed · Progress saved locally · Free to play
            </p>
          </div>
        </div>

        {/* Returning player hint */}
        <p className="text-center mt-4 text-sm text-gray-600 font-body">
          Already played? Enter the same name to recover your progress
        </p>
      </div>
    </div>
  );
}

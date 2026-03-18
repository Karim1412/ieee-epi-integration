import React, { useState, useRef, useCallback, useEffect } from 'react';
import { sound } from '../../utils/sounds';

const ROUNDS = 5;
const MIN_DELAY = 1500;
const MAX_DELAY = 4000;

export default function ReactionGame({ onGameOver }) {
  const [phase, setPhase] = useState('intro'); // intro, waiting, ready, clicked, results
  const [round, setRound] = useState(0);
  const [times, setTimes] = useState([]);
  const [currentTime, setCurrentTime] = useState(null);
  const [tooEarly, setTooEarly] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const timerRef = useRef(null);
  const startRef = useRef(null);

  const calcScore = (avgMs) => {
    if (avgMs < 200) return 100;
    if (avgMs < 250) return 90;
    if (avgMs < 300) return 80;
    if (avgMs < 400) return 60;
    if (avgMs < 500) return 40;
    return 20;
  };

  const showReady = useCallback(() => {
    const delay = MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY);
    timerRef.current = setTimeout(() => {
      setPhase('ready');
      startRef.current = Date.now();
      sound.countdown();
    }, delay);
  }, []);

  const startCountdown = useCallback(() => {
    setPhase('counting');
    let c = 3;
    setCountdown(c);
    const id = setInterval(() => {
      c--;
      setCountdown(c);
      sound.tick();
      if (c <= 0) {
        clearInterval(id);
        setRound(1);
        setPhase('waiting');
        showReady();
      }
    }, 800);
  }, [showReady]);

  const handleClick = useCallback(() => {
    if (phase === 'waiting') {
      // Too early!
      clearTimeout(timerRef.current);
      setTooEarly(true);
      setPhase('clicked');
      sound.fail();
      setTimes(t => [...t, 999]);
      setTimeout(() => {
        setTooEarly(false);
        if (round < ROUNDS) {
          setRound(r => r + 1);
          setPhase('waiting');
          showReady();
        } else {
          setPhase('results');
        }
      }, 1200);
    } else if (phase === 'ready') {
      const rt = Date.now() - startRef.current;
      setCurrentTime(rt);
      setTimes(t => [...t, rt]);
      setPhase('clicked');
      sound.success();
      setTimeout(() => {
        setCurrentTime(null);
        if (round < ROUNDS) {
          setRound(r => r + 1);
          setPhase('waiting');
          showReady();
        } else {
          setPhase('results');
        }
      }, 1000);
    }
  }, [phase, round, showReady]);

  useEffect(() => {
    if (phase === 'results') {
      const valid = times.filter(t => t < 900);
      const avg = valid.length ? Math.round(valid.reduce((a,b)=>a+b,0)/valid.length) : 999;
      const score = calcScore(avg);
      setTimeout(() => onGameOver(score), 3000);
    }
  }, [phase, times, onGameOver]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const bgColor = phase === 'ready' ? '#00ff88' : phase === 'waiting' ? '#0d1528' : '#030712';
  const valid = times.filter(t => t < 900);
  const avg = valid.length ? Math.round(valid.reduce((a,b)=>a+b,0)/valid.length) : 0;

  if (phase === 'results') {
    const score = calcScore(avg);
    const rating = avg < 200 ? 'LIGHTNING ⚡' : avg < 300 ? 'FAST 🔥' : avg < 400 ? 'GOOD 👍' : 'SLOW 🐢';
    return (
      <div className="flex flex-col items-center gap-6 py-8 text-center">
        <div className="text-6xl">⚡</div>
        <h2 className="font-display text-3xl font-black text-white">REFLEX RESULTS</h2>
        <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
          <div className="glass rounded-xl p-4 border border-neon-purple/20">
            <div className="font-display text-2xl font-black text-neon-purple">{avg}ms</div>
            <div className="font-mono text-xs text-gray-500 mt-1">AVG TIME</div>
          </div>
          <div className="glass rounded-xl p-4 border border-neon-blue/20">
            <div className="font-display text-2xl font-black text-neon-blue">{score}</div>
            <div className="font-mono text-xs text-gray-500 mt-1">SCORE</div>
          </div>
          <div className="glass rounded-xl p-4 border border-neon-green/20">
            <div className="font-display text-lg font-black text-neon-green">{rating}</div>
            <div className="font-mono text-xs text-gray-500 mt-1">RATING</div>
          </div>
        </div>
        <div className="flex gap-3">
          {times.map((t, i) => (
            <div key={i} className={`glass rounded-lg px-3 py-2 text-center border ${t < 900 ? 'border-neon-green/30' : 'border-red-500/30'}`}>
              <div className={`font-mono text-sm font-bold ${t < 900 ? 'text-neon-green' : 'text-red-400'}`}>{t < 900 ? `${t}ms` : 'EARLY'}</div>
              <div className="font-mono text-xs text-gray-600">R{i+1}</div>
            </div>
          ))}
        </div>
        <p className="text-gray-400 font-body animate-pulse">Submitting your score...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Round indicator */}
      <div className="flex items-center gap-3">
        <span className="font-mono text-sm text-gray-400">ROUND</span>
        <div className="flex gap-2">
          {Array.from({length:ROUNDS}).map((_,i)=>(
            <div key={i} className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-display font-black text-xs transition-all ${
              i < times.length ? 'bg-neon-blue/20 border-neon-blue text-neon-blue' :
              i === round-1 ? 'border-white text-white animate-pulse' :
              'border-gray-700 text-gray-700'
            }`}>{i+1}</div>
          ))}
        </div>
      </div>

      {/* Main clickable area */}
      <div
        onClick={phase === 'waiting' || phase === 'ready' ? handleClick : undefined}
        className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer select-none"
        style={{
          background: phase === 'ready'
            ? 'radial-gradient(circle, #00ff8830, #00ff8810)'
            : 'radial-gradient(circle, #0d152820, #030712)',
          border: `3px solid ${phase === 'ready' ? '#00ff88' : '#00d4ff30'}`,
          boxShadow: phase === 'ready' ? '0 0 60px #00ff8840, 0 0 120px #00ff8820' : '0 0 20px #00d4ff10',
        }}
      >
        {phase === 'intro' && (
          <div className="text-center px-6">
            <div className="text-5xl mb-4">⚡</div>
            <p className="font-body text-gray-300 mb-6 text-sm">Click when the circle turns <span className="text-neon-green font-bold">GREEN</span></p>
            <button onClick={startCountdown}
              className="px-8 py-3 font-display font-bold text-dark-900 bg-neon-purple rounded-lg"
              style={{boxShadow:'0 0 20px #b14eff60'}}>
              START
            </button>
          </div>
        )}
        {phase === 'counting' && (
          <div className="text-center">
            <div className="font-display text-8xl font-black text-neon-blue" style={{textShadow:'0 0 40px #00d4ff'}}>{countdown}</div>
            <div className="font-mono text-sm text-gray-500 mt-2">GET READY</div>
          </div>
        )}
        {phase === 'waiting' && (
          <div className="text-center">
            <div className="font-display text-2xl font-black text-gray-600">WAIT...</div>
            <div className="font-mono text-xs text-gray-700 mt-2">Don't click yet!</div>
          </div>
        )}
        {phase === 'ready' && (
          <div className="text-center">
            <div className="font-display text-4xl font-black text-neon-green" style={{textShadow:'0 0 30px #00ff88'}}>CLICK!</div>
            <div className="font-mono text-xs text-neon-green/60 mt-2">NOW!</div>
          </div>
        )}
        {phase === 'clicked' && (
          <div className="text-center">
            {tooEarly ? (
              <>
                <div className="font-display text-2xl font-black text-red-400">TOO EARLY!</div>
                <div className="font-mono text-xs text-gray-500 mt-2">Wait for GREEN</div>
              </>
            ) : (
              <>
                <div className="font-display text-4xl font-black text-neon-blue">{currentTime}ms</div>
                <div className="font-mono text-xs text-gray-400 mt-2">
                  {currentTime < 200 ? '⚡ LIGHTNING!' : currentTime < 300 ? '🔥 Fast!' : currentTime < 400 ? '👍 Good' : '🐢 Slow'}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Best time */}
      {valid.length > 0 && (
        <div className="font-mono text-sm text-gray-500">
          Best: <span className="text-neon-green">{Math.min(...valid)}ms</span>
          {' '}· Avg: <span className="text-neon-blue">{avg}ms</span>
        </div>
      )}
    </div>
  );
}

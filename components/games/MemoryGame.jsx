import React, { useState, useEffect, useCallback, useRef } from 'react';
import { sound } from '../../utils/sounds';

const ICONS = ['⚡','🔌','💡','🖥️','📡','🛰️','🔬','🧬','⚙️','🔋','📱','🌐'];
const GRID_SIZE = 4; // 4x4 = 16 cards = 8 pairs

const makeCards = () => {
  const icons = ICONS.slice(0, 8);
  const pairs = [...icons, ...icons];
  return pairs.sort(() => Math.random() - 0.5).map((icon, i) => ({
    id: i, icon, flipped: false, matched: false
  }));
};

export default function MemoryGame({ onGameOver }) {
  const [cards, setCards] = useState(() => makeCards());
  const [selected, setSelected] = useState([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [phase, setPhase] = useState('preview'); // preview, playing, done
  const [startTime, setStartTime] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [previewCountdown, setPreviewCountdown] = useState(3);
  const lockRef = useRef(false);
  const timerRef = useRef(null);

  // Preview phase
  useEffect(() => {
    if (phase !== 'preview') return;
    // Show all cards for 3 seconds
    setCards(c => c.map(card => ({ ...card, flipped: true })));
    let count = 3;
    const id = setInterval(() => {
      count--;
      setPreviewCountdown(count);
      if (count <= 0) {
        clearInterval(id);
        setCards(c => c.map(card => ({ ...card, flipped: false })));
        setPhase('playing');
        setStartTime(Date.now());
      }
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Timer
  useEffect(() => {
    if (phase !== 'playing') return;
    timerRef.current = setInterval(() => setElapsed(Math.floor((Date.now() - startTime) / 1000)), 500);
    return () => clearInterval(timerRef.current);
  }, [phase, startTime]);

  const handleFlip = useCallback((id) => {
    if (lockRef.current || phase !== 'playing') return;
    const card = cards.find(c => c.id === id);
    if (!card || card.flipped || card.matched) return;
    if (selected.length === 1 && selected[0] === id) return;

    sound.flip();
    setCards(c => c.map(card => card.id === id ? { ...card, flipped: true } : card));
    const newSelected = [...selected, id];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      lockRef.current = true;
      setMoves(m => m + 1);
      const [a, b] = newSelected.map(sid => cards.find(c => c.id === sid));
      if (a.icon === b.icon) {
        sound.match();
        setMatches(m => {
          const newM = m + 1;
          if (newM === 8) {
            clearInterval(timerRef.current);
            setPhase('done');
          }
          return newM;
        });
        setCards(c => c.map(card => newSelected.includes(card.id) ? { ...card, matched: true } : card));
        setSelected([]);
        lockRef.current = false;
      } else {
        sound.fail();
        setTimeout(() => {
          setCards(c => c.map(card => newSelected.includes(card.id) ? { ...card, flipped: false } : card));
          setSelected([]);
          lockRef.current = false;
        }, 900);
      }
    }
  }, [cards, selected, phase]);

  useEffect(() => {
    if (phase === 'done') {
      const score = calcScore(moves, elapsed);
      setTimeout(() => onGameOver(score), 2500);
    }
  }, [phase, moves, elapsed, onGameOver]);

  const calcScore = (moves, time) => {
    const base = 100;
    const movePenalty = Math.max(0, (moves - 8) * 2);
    const timePenalty = Math.max(0, Math.floor(time / 5));
    return Math.max(20, base - movePenalty - timePenalty);
  };

  if (phase === 'done') {
    const score = calcScore(moves, elapsed);
    return (
      <div className="flex flex-col items-center gap-6 py-8 text-center">
        <div className="text-6xl">🧠</div>
        <h2 className="font-display text-3xl font-black text-white">MATRIX CLEARED!</h2>
        <div className="grid grid-cols-3 gap-4">
          {[{v:score,l:'SCORE',c:'text-neon-orange',b:'border-neon-orange/20'},{v:`${moves}`,l:'MOVES',c:'text-neon-blue',b:'border-neon-blue/20'},{v:`${elapsed}s`,l:'TIME',c:'text-neon-purple',b:'border-neon-purple/20'}].map(({v,l,c,b})=>(
            <div key={l} className={`glass rounded-xl p-4 border ${b}`}>
              <div className={`font-display text-3xl font-black ${c}`}>{v}</div>
              <div className="font-mono text-xs text-gray-500 mt-1">{l}</div>
            </div>
          ))}
        </div>
        <p className="font-body text-gray-400 animate-pulse">Submitting your score...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Stats bar */}
      <div className="flex items-center gap-6 font-mono text-sm">
        <div><span className="text-gray-500">MOVES: </span><span className="text-neon-orange font-bold">{moves}</span></div>
        <div><span className="text-gray-500">PAIRS: </span><span className="text-neon-green font-bold">{matches}/8</span></div>
        <div><span className="text-gray-500">TIME: </span><span className="text-neon-blue font-bold">{elapsed}s</span></div>
      </div>

      {/* Preview overlay message */}
      {phase === 'preview' && (
        <div className="text-center">
          <div className="font-display text-lg font-bold text-neon-orange">MEMORIZE! ({previewCountdown}s)</div>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {cards.map(card => (
          <div
            key={card.id}
            onClick={() => handleFlip(card.id)}
            className="relative cursor-pointer select-none"
            style={{ perspective: '600px', width: 64, height: 64 }}
          >
            <div
              className="w-full h-full transition-all duration-300"
              style={{
                transformStyle: 'preserve-3d',
                transform: card.flipped || card.matched ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* Back */}
              <div
                className="absolute inset-0 rounded-xl flex items-center justify-center"
                style={{
                  backfaceVisibility: 'hidden',
                  background: 'linear-gradient(135deg, #0d1528, #162040)',
                  border: '1px solid rgba(0,212,255,0.2)',
                  boxShadow: 'inset 0 0 10px rgba(0,212,255,0.05)'
                }}
              >
                <div className="text-neon-blue/30 text-2xl font-bold">?</div>
              </div>
              {/* Front */}
              <div
                className={`absolute inset-0 rounded-xl flex items-center justify-center text-3xl transition-all ${card.matched ? 'opacity-60' : ''}`}
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  background: card.matched
                    ? 'linear-gradient(135deg, rgba(0,255,136,0.15), rgba(0,255,136,0.05))'
                    : 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(177,78,255,0.1))',
                  border: card.matched ? '1px solid rgba(0,255,136,0.4)' : '1px solid rgba(0,212,255,0.3)',
                  boxShadow: card.matched ? '0 0 12px rgba(0,255,136,0.2)' : '0 0 8px rgba(0,212,255,0.15)'
                }}
              >
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="w-full max-w-xs">
        <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-neon-orange to-neon-purple rounded-full transition-all duration-500"
            style={{width:`${(matches/8)*100}%`, boxShadow:'0 0 8px #ff6b00'}} />
        </div>
        <div className="text-center mt-1 font-mono text-xs text-gray-600">{matches} / 8 pairs matched</div>
      </div>
    </div>
  );
}

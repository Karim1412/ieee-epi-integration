import React, { useState, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { CHALLENGES, POINTS } from '../../data/gameData';
import SnakeGame from '../games/SnakeGame';
import QuizGame from '../games/QuizGame';
import ReactionGame from '../games/ReactionGame';
import MemoryGame from '../games/MemoryGame';
import { sound } from '../../utils/sounds';
import { fireConfetti } from '../../utils/confetti';

const GAME_COMPONENTS = {
  snake: SnakeGame,
  quiz: QuizGame,
  reaction: ReactionGame,
  memory: MemoryGame,
};

function calcPoints(rawScore, challenge) {
  // Convert raw game score to challenge points
  // Each game returns a "quality" score 0-100+
  if (rawScore >= 80) return POINTS.FIRST;
  if (rawScore >= 50) return POINTS.SECOND;
  if (rawScore >= 20) return POINTS.THIRD;
  return POINTS.PARTICIPATION;
}

export default function GamePage() {
  const { activeChallenge, goToHub, submitScore, leaderboard, currentUser } = useApp();
  const [phase, setPhase] = useState('playing'); // playing, result, ieee
  const [rawScore, setRawScore] = useState(0);
  const [earnedPts, setEarnedPts] = useState(0);

  const challenge = activeChallenge;
  if (!challenge) return null;

  const GameComponent = GAME_COMPONENTS[challenge.game];

  const handleGameOver = useCallback((score) => {
    const pts = calcPoints(score, challenge);
    setRawScore(score);
    setEarnedPts(pts);
    submitScore(challenge.id, pts);

    if (pts === POINTS.FIRST) {
      sound.levelUp();
      fireConfetti(4000);
    } else {
      sound.success();
    }
    setPhase('result');
  }, [challenge, submitScore]);

  if (phase === 'ieee') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-2xl w-full text-center">
          <div className="glass rounded-3xl p-10 border border-neon-blue/20" style={{boxShadow:'0 0 60px rgba(0,212,255,0.08)'}}>
            <div className="text-6xl mb-6">🌐</div>
            <div className="font-mono text-xs text-neon-blue/60 tracking-widest mb-3">IEEE INSIGHT</div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white mb-6 leading-snug">
              {challenge.ieeeMessage}
            </h2>
            <div className="w-16 h-px bg-neon-blue/30 mx-auto mb-6" />
            <p className="font-body text-gray-400 mb-8 max-w-md mx-auto">
              Being an active IEEE member means being at the forefront of technology, leadership, and global impact.
            </p>
            <button
              onClick={() => { sound.click(); goToHub(); }}
              className="px-10 py-4 font-display font-bold text-dark-900 bg-neon-blue rounded-xl glow-btn"
              style={{boxShadow:'0 0 25px #00d4ff50'}}
            >
              BACK TO HUB →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'result') {
    const tier = earnedPts === POINTS.FIRST ? 'FIRST PLACE' : earnedPts === POINTS.SECOND ? 'SECOND PLACE' : earnedPts === POINTS.THIRD ? 'THIRD PLACE' : 'PARTICIPANT';
    const tierColor = earnedPts === POINTS.FIRST ? '#ffd700' : earnedPts === POINTS.SECOND ? '#c0c0c0' : earnedPts === POINTS.THIRD ? '#cd7f32' : '#00d4ff';
    const tierIcon = earnedPts === POINTS.FIRST ? '🥇' : earnedPts === POINTS.SECOND ? '🥈' : earnedPts === POINTS.THIRD ? '🥉' : '🏅';

    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-lg w-full text-center">
          <div className="glass rounded-3xl p-8 border" style={{borderColor: tierColor + '40', boxShadow:`0 0 40px ${tierColor}15`}}>
            <div className="text-7xl mb-4">{tierIcon}</div>
            <div className="font-mono text-xs tracking-widest mb-2" style={{color: tierColor + '80'}}>
              {challenge.title.toUpperCase()} · COMPLETE
            </div>
            <h2 className="font-display text-3xl font-black mb-1" style={{color: tierColor}}>
              {tier}
            </h2>
            <div className="font-display text-6xl font-black text-white my-6">
              +{earnedPts}
              <span className="text-2xl text-gray-500 ml-2">pts</span>
            </div>

            {/* Badge earned */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{background: challenge.colorDark, border: `1px solid ${challenge.color}50`}}>
              <span className="text-xl">{challenge.badge.icon}</span>
              <span className="font-mono text-sm font-bold" style={{color: challenge.color}}>
                "{challenge.badge.name}" badge earned!
              </span>
            </div>

            <div className="flex gap-3 justify-center">
              <button
                onClick={() => { sound.click(); setPhase('ieee'); }}
                className="px-6 py-3 font-display font-bold text-sm rounded-xl glow-btn"
                style={{background: challenge.colorDark, border:`1px solid ${challenge.color}50`, color: challenge.color}}
              >
                READ IEEE TIP →
              </button>
              <button
                onClick={() => { sound.click(); goToHub(); }}
                className="px-6 py-3 font-display font-bold text-sm text-white glass rounded-xl border border-white/10 hover:border-white/20 transition-all"
              >
                BACK TO HUB
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Game header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => { sound.click(); goToHub(); }}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors font-body text-sm"
          >
            ← Exit Game
          </button>
          <div className="text-center">
            <div className="font-display text-xl font-black" style={{color: challenge.color}}>
              {challenge.icon} {challenge.title}
            </div>
            <div className="font-mono text-xs text-gray-500">DAY {challenge.day} CHALLENGE</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-xs text-gray-600">MAX REWARD</div>
            <div className="font-display font-bold text-neon-blue">{POINTS.FIRST} pts</div>
          </div>
        </div>

        {/* Points guide */}
        <div className="flex justify-center gap-4 mb-8">
          {[{pts:POINTS.FIRST,label:'1st',color:'#ffd700'},{pts:POINTS.SECOND,label:'2nd',color:'#c0c0c0'},{pts:POINTS.THIRD,label:'3rd',color:'#cd7f32'},{pts:POINTS.PARTICIPATION,label:'Played',color:'#00d4ff'}].map(({pts,label,color})=>(
            <div key={label} className="text-center glass rounded-lg px-3 py-1.5 border border-white/5">
              <div className="font-display font-black text-sm" style={{color}}>{pts}</div>
              <div className="font-mono text-[10px] text-gray-600">{label}</div>
            </div>
          ))}
        </div>

        {/* Game container */}
        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <GameComponent onGameOver={handleGameOver} />
          </div>
        </div>
      </div>
    </div>
  );
}

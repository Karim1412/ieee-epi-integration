import React, { useState, useEffect, useRef, useCallback } from 'react';
import { QUIZ_QUESTIONS } from '../../data/gameData';
import { sound } from '../../utils/sounds';

const TOTAL_Q = 10;
const TIME_PER_Q = 15;
function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

export default function QuizGame({ onGameOver }) {
  const [questions] = useState(() => shuffle(QUIZ_QUESTIONS).slice(0, TOTAL_Q));
  const [shuffledOpts] = useState(() => []);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_Q);
  const [phase, setPhase] = useState('playing');
  const [answers, setAnswers] = useState([]);
  const timerRef = useRef(null);
  const startTimeRef = useRef(Date.now());
  const revealedRef = useRef(false);

  // Build shuffled options once
  useEffect(() => {
    questions.forEach(qq => {
      shuffledOpts.push(shuffle(qq.options.map((o, i) => ({ text: o, idx: i }))));
    });
  }, []);

  const nextQuestion = useCallback((ansIdx, pts, correct) => {
    clearInterval(timerRef.current);
    setAnswers(prev => [...prev, { correct, pts }]);
    if (qIndex < TOTAL_Q - 1) {
      setTimeout(() => {
        revealedRef.current = false;
        setQIndex(i => i + 1);
        setSelected(null);
        setRevealed(false);
        setTimeLeft(TIME_PER_Q);
        startTimeRef.current = Date.now();
      }, 1200);
    } else {
      setTimeout(() => setPhase('result'), 1200);
    }
  }, [qIndex]);

  const handleSelect = useCallback((optIdx) => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setSelected(optIdx);
    setRevealed(true);
    clearInterval(timerRef.current);
    const q = questions[qIndex];
    const elapsed = (Date.now() - startTimeRef.current) / 1000;
    const timeBonus = Math.max(0, Math.floor((TIME_PER_Q - elapsed) * 0.5));
    const isCorrect = optIdx === q.correct;
    let pts = 0;
    if (isCorrect) { pts = q.points + timeBonus; setScore(s => s + pts); sound.success(); }
    else sound.fail();
    nextQuestion(optIdx, pts, isCorrect);
  }, [questions, qIndex, nextQuestion]);

  useEffect(() => {
    if (phase !== 'playing') return;
    revealedRef.current = false;
    startTimeRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          if (!revealedRef.current) { revealedRef.current = true; sound.fail(); setRevealed(true); nextQuestion(-1, 0, false); }
          return 0;
        }
        if (t <= 5) sound.tick();
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [qIndex, phase]);

  useEffect(() => {
    if (phase === 'result') setTimeout(() => onGameOver(score), 2500);
  }, [phase, score, onGameOver]);

  const q = questions[qIndex];
  const opts = shuffledOpts[qIndex] || q.options.map((o, i) => ({ text: o, idx: i }));
  const timerPct = (timeLeft / TIME_PER_Q) * 100;
  const timerColor = timeLeft > 8 ? '#00d4ff' : timeLeft > 4 ? '#ff6b00' : '#ff0080';

  if (phase === 'result') {
    const correct = answers.filter(a => a.correct).length;
    return (
      <div className="flex flex-col items-center gap-6 py-8 text-center">
        <div className="text-6xl">⚡</div>
        <h2 className="font-display text-3xl font-black text-white">QUIZ COMPLETE!</h2>
        <div className="grid grid-cols-3 gap-4">
          {[{v:score,l:'TOTAL PTS',c:'text-neon-blue',b:'border-neon-blue/20'},{v:`${correct}/${TOTAL_Q}`,l:'CORRECT',c:'text-neon-green',b:'border-neon-green/20'},{v:`${Math.round(correct/TOTAL_Q*100)}%`,l:'ACCURACY',c:'text-neon-purple',b:'border-neon-purple/20'}].map(({v,l,c,b})=>(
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
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="font-mono text-sm text-gray-400">Q {qIndex+1}/{TOTAL_Q}</div>
        <div className="font-display text-lg font-black text-neon-blue">{score} pts</div>
        <div className="font-mono text-sm font-bold" style={{color:timerColor}}>{timeLeft}s</div>
      </div>
      <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-1000" style={{width:`${timerPct}%`,background:timerColor,boxShadow:`0 0 8px ${timerColor}`}} />
      </div>
      <div className="glass rounded-2xl p-6 border border-neon-blue/15">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2 py-0.5 text-xs font-mono rounded bg-neon-blue/10 text-neon-blue border border-neon-blue/20">{q.category}</span>
          <span className="text-xs text-gray-600 font-mono">+{q.points} base pts</span>
        </div>
        <p className="font-body text-lg sm:text-xl font-semibold text-white leading-relaxed">{q.question}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {opts.map(({text,idx},oi) => {
          let cls = 'border-white/10 text-gray-300 hover:border-neon-blue/40 hover:text-white bg-dark-700/50';
          if (revealed) {
            if (idx===q.correct) cls='border-neon-green/60 text-neon-green bg-neon-green/10';
            else if (idx===selected) cls='border-red-500/60 text-red-400 bg-red-500/10';
            else cls='border-white/5 text-gray-600 bg-dark-900/50';
          }
          return (
            <button key={idx} onClick={()=>handleSelect(idx)} disabled={revealed}
              className={`relative p-4 rounded-xl border font-body font-semibold text-left transition-all ${cls} ${!revealed?'cursor-pointer':'cursor-default'}`}>
              <span className="font-mono text-xs mr-2 opacity-50">{String.fromCharCode(65+oi)}.</span>
              {text}
              {revealed&&idx===q.correct&&<span className="absolute right-3 top-1/2 -translate-y-1/2">✓</span>}
              {revealed&&idx===selected&&idx!==q.correct&&<span className="absolute right-3 top-1/2 -translate-y-1/2">✗</span>}
            </button>
          );
        })}
      </div>
      <div className="flex gap-1.5 justify-center">
        {answers.map((a,i)=><div key={i} className={`w-2 h-2 rounded-full ${a.correct?'bg-neon-green':'bg-red-500'}`}/>)}
        {Array.from({length:TOTAL_Q-answers.length}).map((_,i)=>(
          <div key={`e${i}`} className={`w-2 h-2 rounded-full ${i===0?'bg-neon-blue animate-pulse':'bg-dark-600 border border-white/10'}`}/>
        ))}
      </div>
    </div>
  );
}

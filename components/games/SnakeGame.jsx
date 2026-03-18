import React, { useEffect, useRef, useState, useCallback } from 'react';
import { sound } from '../../utils/sounds';

const CELL = 20;
const COLS = 20;
const ROWS = 20;
const DIRS = { ArrowUp: [0,-1], ArrowDown: [0,1], ArrowLeft: [-1,0], ArrowRight: [1,0] };

const randomPos = (snake = []) => {
  let pos;
  do {
    pos = [Math.floor(Math.random() * COLS), Math.floor(Math.random() * ROWS)];
  } while (snake.some(s => s[0] === pos[0] && s[1] === pos[1]));
  return pos;
};

export default function SnakeGame({ onGameOver }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    snake: [[10,10],[9,10],[8,10]],
    dir: [1,0], nextDir: [1,0],
    food: [15,10], score: 0,
    running: false, gameOver: false, speed: 150
  });
  const loopRef = useRef(null);
  const animRef = useRef(null);
  const [displayScore, setDisplayScore] = useState(0);
  const [gamePhase, setGamePhase] = useState('idle');
  const [countdown, setCountdown] = useState(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const s = stateRef.current;
    const W = COLS * CELL, H = ROWS * CELL;
    ctx.fillStyle = '#030712';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(0,212,255,0.05)';
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= COLS; x++) { ctx.beginPath(); ctx.moveTo(x*CELL,0); ctx.lineTo(x*CELL,H); ctx.stroke(); }
    for (let y = 0; y <= ROWS; y++) { ctx.beginPath(); ctx.moveTo(0,y*CELL); ctx.lineTo(W,y*CELL); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(0,212,255,0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1,1,W-2,H-2);
    const [fx,fy] = s.food;
    const pulse = Math.sin(Date.now()/200)*0.3+0.7;
    ctx.shadowColor='#ff6b00'; ctx.shadowBlur=15*pulse;
    ctx.fillStyle='#ff6b00';
    ctx.beginPath(); ctx.arc(fx*CELL+CELL/2,fy*CELL+CELL/2,CELL/2-2,0,Math.PI*2); ctx.fill();
    ctx.shadowBlur=0; ctx.fillStyle='#ffaa44';
    ctx.beginPath(); ctx.arc(fx*CELL+CELL/2,fy*CELL+CELL/2,CELL/4,0,Math.PI*2); ctx.fill();
    s.snake.forEach(([x,y],i) => {
      const ratio = 1-i/s.snake.length;
      if (i===0) { ctx.shadowColor='#00ff88'; ctx.shadowBlur=12; ctx.fillStyle='#00ff88'; }
      else { ctx.shadowColor='#00d4ff'; ctx.shadowBlur=6*ratio; ctx.fillStyle=`rgb(0,${Math.floor(120+100*ratio)},${Math.floor(180+75*ratio)})`; }
      const pad=i===0?1:2;
      ctx.fillRect(x*CELL+pad,y*CELL+pad,CELL-pad*2,CELL-pad*2);
      if (i===0) { ctx.shadowBlur=0; ctx.fillStyle='#030712'; ctx.fillRect(x*CELL+4,y*CELL+4,3,3); ctx.fillRect(x*CELL+CELL-7,y*CELL+4,3,3); }
    });
    ctx.shadowBlur=0;
    ctx.fillStyle='rgba(0,0,0,0.6)'; ctx.fillRect(5,5,130,28);
    ctx.fillStyle='#00d4ff'; ctx.font='bold 14px "Share Tech Mono"';
    ctx.fillText(`SCORE: ${s.score}`,12,23);
    if (s.gameOver) {
      ctx.fillStyle='rgba(3,7,18,0.85)'; ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#ff0080'; ctx.shadowColor='#ff0080'; ctx.shadowBlur=20;
      ctx.font='bold 28px "Orbitron"'; ctx.textAlign='center';
      ctx.fillText('GAME OVER',W/2,H/2-20);
      ctx.shadowBlur=0; ctx.fillStyle='#00d4ff'; ctx.font='16px "Share Tech Mono"';
      ctx.fillText(`FINAL: ${s.score} pts`,W/2,H/2+15);
      ctx.fillStyle='#64748b'; ctx.font='12px "Rajdhani"';
      ctx.fillText('Submitting score...',W/2,H/2+45);
      ctx.textAlign='left';
    }
  }, []);

  const endGame = useCallback(() => {
    const s = stateRef.current;
    s.running=false; s.gameOver=true;
    clearInterval(loopRef.current); cancelAnimationFrame(animRef.current);
    sound.gameOver(); draw();
    setGamePhase('over');
    setTimeout(() => onGameOver(s.score), 2000);
  }, [draw, onGameOver]);

  const gameLoop = useCallback(() => {
    const s = stateRef.current;
    if (!s.running) return;
    s.dir=[...s.nextDir];
    const head=[s.snake[0][0]+s.dir[0], s.snake[0][1]+s.dir[1]];
    if (head[0]<0||head[0]>=COLS||head[1]<0||head[1]>=ROWS) { endGame(); return; }
    if (s.snake.some(seg=>seg[0]===head[0]&&seg[1]===head[1])) { endGame(); return; }
    const ate=head[0]===s.food[0]&&head[1]===s.food[1];
    const newSnake=[head,...s.snake];
    if (!ate) newSnake.pop();
    else {
      s.score+=10; s.food=randomPos(newSnake); sound.eat();
      setDisplayScore(s.score);
      if (s.score%50===0) { s.speed=Math.max(80,s.speed-10); clearInterval(loopRef.current); loopRef.current=setInterval(gameLoop,s.speed); }
    }
    s.snake=newSnake; draw();
  }, [draw, endGame]);

  const animLoop = useCallback(() => { draw(); animRef.current=requestAnimationFrame(animLoop); }, [draw]);

  const startGame = useCallback(() => {
    let c=3; setCountdown(c); setGamePhase('countdown'); sound.countdown();
    const id=setInterval(()=>{
      c--;
      if (c>0) { setCountdown(c); sound.countdown(); }
      else {
        clearInterval(id); setCountdown(null); setGamePhase('playing');
        stateRef.current={ snake:[[10,10],[9,10],[8,10]], dir:[1,0], nextDir:[1,0], food:randomPos([[10,10],[9,10],[8,10]]), score:0, running:true, gameOver:false, speed:150 };
        setDisplayScore(0);
        loopRef.current=setInterval(gameLoop,150);
        animRef.current=requestAnimationFrame(animLoop);
      }
    },1000);
  }, [gameLoop, animLoop]);

  useEffect(() => { draw(); return () => { clearInterval(loopRef.current); cancelAnimationFrame(animRef.current); }; }, [draw]);

  useEffect(() => {
    const handleKey=(e)=>{
      if (DIRS[e.key]) { e.preventDefault(); const s=stateRef.current; const [nx,ny]=DIRS[e.key]; if(nx!==-s.dir[0]||ny!==-s.dir[1]) s.nextDir=[nx,ny]; }
    };
    window.addEventListener('keydown',handleKey);
    return ()=>window.removeEventListener('keydown',handleKey);
  }, []);

  const touchStart=useRef(null);
  const handleTouchStart=(e)=>{touchStart.current=[e.touches[0].clientX,e.touches[0].clientY];};
  const handleTouchEnd=(e)=>{
    if(!touchStart.current)return;
    const dx=e.changedTouches[0].clientX-touchStart.current[0], dy=e.changedTouches[0].clientY-touchStart.current[1];
    const s=stateRef.current;
    if(Math.abs(dx)>Math.abs(dy)){const nd=dx>0?[1,0]:[-1,0]; if(nd[0]!==-s.dir[0])s.nextDir=nd;}
    else{const nd=dy>0?[0,1]:[0,-1]; if(nd[1]!==-s.dir[1])s.nextDir=nd;}
    touchStart.current=null;
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center justify-between w-full max-w-[400px]">
        <div className="font-mono text-sm text-gray-400">SCORE</div>
        <div className="font-display text-2xl font-black text-neon-green">{displayScore}</div>
        <div className="font-mono text-xs text-gray-600 hidden sm:block">ARROW KEYS</div>
      </div>
      <div className="relative">
        <canvas ref={canvasRef} width={COLS*CELL} height={ROWS*CELL}
          className="rounded-lg border border-neon-blue/20 max-w-full"
          style={{maxWidth:'400px',height:'auto',touchAction:'none'}}
          onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}
        />
        {countdown!==null&&(
          <div className="absolute inset-0 flex items-center justify-center bg-dark-900/70 rounded-lg">
            <div className="font-display text-8xl font-black text-neon-blue" style={{textShadow:'0 0 40px #00d4ff'}}>{countdown}</div>
          </div>
        )}
        {gamePhase==='idle'&&(
          <div className="absolute inset-0 flex items-center justify-center bg-dark-900/70 rounded-lg">
            <div className="text-center">
              <div className="text-5xl mb-4">🐍</div>
              <p className="font-body text-gray-400 text-sm mb-4">Arrow keys or swipe to move</p>
              <button onClick={startGame} className="px-8 py-3 font-display font-bold text-dark-900 bg-neon-green rounded-lg glow-btn" style={{boxShadow:'0 0 20px #00ff8860'}}>START GAME</button>
            </div>
          </div>
        )}
      </div>
      <div className="sm:hidden grid grid-cols-3 gap-2 mt-2">
        {[['','ArrowUp',''],['ArrowLeft','','ArrowRight'],['','ArrowDown','']].map((row,ri)=>
          row.map((key,ci)=>key?(
            <button key={`${ri}-${ci}`} onTouchStart={()=>{const s=stateRef.current;const[nx,ny]=DIRS[key];if(nx!==-s.dir[0]||ny!==-s.dir[1])s.nextDir=[nx,ny];}}
              className="w-14 h-14 glass border border-neon-blue/30 rounded-lg text-xl flex items-center justify-center active:bg-neon-blue/20">
              {key==='ArrowUp'?'↑':key==='ArrowDown'?'↓':key==='ArrowLeft'?'←':'→'}
            </button>
          ):<div key={`${ri}-${ci}`} className="w-14 h-14"/>)
        )}
      </div>
    </div>
  );
}

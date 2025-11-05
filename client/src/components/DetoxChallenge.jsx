import React, { useEffect, useState } from 'react';

const DAYS = [
  'Replace plastic bottle with steel/glass',
  'Try vinegar + water cleaner',
  'Cook a meal with fresh ingredients',
  'Go fragrance-free today',
  'Store leftovers in glass',
  'Air out rooms for 15 minutes',
  'Make a simple baking soda scrub'
];
const KEY = 'lc_challenge_v1';

export default function DetoxChallenge() {
  const [checks, setChecks] = useState(() => JSON.parse(localStorage.getItem(KEY) || '[]'));
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(checks)); }, [checks]);

  const toggle = (i) => {
    const next = [...checks];
    next[i] = !next[i];
    setChecks(next);
  };

  const allDone = checks.filter(Boolean).length === DAYS.length;

  return (
    <div className="card p-6 relative overflow-hidden">
      <ul className="space-y-3">
        {DAYS.map((d, i) => (
          <li key={i} className="flex items-center gap-3">
            <input type="checkbox" checked={!!checks[i]} onChange={() => toggle(i)} className="w-5 h-5 accent-deep" />
            <span>{`Day ${i+1}: ${d}`}</span>
          </li>
        ))}
      </ul>
      {allDone && (
        <>
          <div className="mt-6 text-center">
            <div className="inline-block px-4 py-2 rounded-full bg-mint border font-semibold">Chemical-Free Hero!</div>
            <div className="text-sm opacity-80 mt-2">You completed the 7-day detox challenge.</div>
          </div>
          <Confetti />
        </>
      )}
    </div>
  );
}

function Confetti() {
  const pieces = new Array(60).fill(0).map((_, i) => ({
    id: i,
    left: Math.random()*100,
    delay: Math.random()*2,
    duration: 3 + Math.random()*2,
    rotate: Math.random()*360,
    emoji: ['✨','🎉','🎊','🍃'][i%4]
  }));
  return (
    <div className="pointer-events-none absolute inset-0">
      {pieces.map(p => (
        <span
          key={p.id}
          style={{
            position:'absolute',
            left: `${p.left}%`,
            top: '-10%',
            animation: `fall ${p.duration}s linear ${p.delay}s forwards`,
            transform: `rotate(${p.rotate}deg)`,
            fontSize: '20px'
          }}
        >{p.emoji}</span>
      ))}
      <style>{`@keyframes fall{from{transform:translateY(0)}to{transform:translateY(120vh)}}`}</style>
    </div>
  );
}

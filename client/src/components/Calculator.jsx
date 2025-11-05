import React, { useMemo, useState } from 'react';

const QUESTIONS = [
  { q: 'How often do you eat packaged/processed foods?', opts: [ ['Rarely', 0], ['Sometimes', 1], ['Often', 2] ] },
  { q: 'Your typical cleaning products are:', opts: [ ['Homemade/natural', 0], ['Mix of both', 1], ['Conventional', 2] ] },
  { q: 'Skincare/cosmetics routine:', opts: [ ['Minimal & fragrance-free', 0], ['Some scented items', 1], ['Heavily scented/many products', 2] ] },
  { q: 'Water bottle/storage:', opts: [ ['Glass/steel', 0], ['Mixed', 1], ['Mostly plastic', 2] ] },
  { q: 'Cookware used most:', opts: [ ['Cast iron/stainless', 0], ['Mixed', 1], ['Non-stick PFAS', 2] ] },
  { q: 'Air fresheners/fragrance at home:', opts: [ ['None', 0], ['Occasional candles', 1], ['Plug-ins/sprays', 2] ] },
];

export default function Calculator() {
  const [answers, setAnswers] = useState([]);
  const [revealed, setRevealed] = useState(false);

  const score = useMemo(() => answers.reduce((a, b) => a + b, 0), [answers]);
  const result = useMemo(() => {
    if (score <= 3) return 'Low';
    if (score <= 7) return 'Moderate';
    return 'High';
  }, [score]);

  const setAnswer = (i, val) => {
    const next = [...answers];
    next[i] = val;
    setAnswers(next);
  };

  const done = answers.length === QUESTIONS.length && answers.every(v => typeof v === 'number');

  return (
    <div className="card p-6">
      <ol className="space-y-5 list-decimal list-inside">
        {QUESTIONS.map((it, i) => (
          <li key={i} className="">
            <div className="font-medium mb-2">{it.q}</div>
            <div className="flex flex-wrap gap-2">
              {it.opts.map(([label, val]) => (
                <button key={label} onClick={() => setAnswer(i, val)} className={`px-3 py-2 rounded border ${answers[i]===val?'bg-deep text-white':'bg-card'}`}>{label}</button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 p-4 bg-mint rounded border">
        <div className="flex items-center justify-between gap-4">
          <div className="font-semibold">Result: {revealed ? result : '—'}</div>
          {done && !revealed && (
            <button className="btn-primary" onClick={() => setRevealed(true)}>Show result</button>
          )}
        </div>
        {revealed && (
          <div className="mt-3 text-sm space-y-1">
            <div>Personalized 3-step plan:</div>
            <ul className="list-disc list-inside">
              <li>Swap one cleaning product for a vinegar solution this week.</li>
              <li>Choose glass/steel for water and storage.</li>
              <li>Go fragrance-free for 30 days.</li>
            </ul>
            <div className="mt-2">Reduce by 30% in 30 Days tips:</div>
            <ul className="list-disc list-inside">
              <li>Cook one extra fresh meal instead of packaged.</li>
              <li>Avoid heating plastic with food.</li>
              <li>Open windows 10 mins/day for fresh air.</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

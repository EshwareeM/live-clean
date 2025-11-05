import React, { useEffect, useMemo, useState } from 'react';

export default function Alternatives() {
  const [data, setData] = useState([]);
  const [tab, setTab] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetch('/api/alternatives')
      .then(r => r.json())
      .then(({ data }) => {
        if (!mounted) return;
        setData(data);
        setLoading(false);
        if (data && data.length && !tab) setTab(data[0].section);
      })
      .catch(() => setLoading(false));
    return () => { mounted = false; };
  }, []);

  const tabs = useMemo(() => data.map(s => s.section), [data]);
  const current = useMemo(() => data.find(s => s.section === tab)?.swaps || [], [data, tab]);

  return (
    <div>
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-full border ${tab === t ? 'bg-deep text-white' : 'bg-card'}`}>{t}</button>
        ))}
      </div>
      {loading ? <div>Loading...</div> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {current.map((s, i) => (
            <div key={i} className="card p-5">
              <div className="text-sm opacity-70">{s.title}</div>
              <div className="font-semibold mt-1">Swap: {s.swap}</div>
              <div className="text-sm mt-2 opacity-80">{s.note}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

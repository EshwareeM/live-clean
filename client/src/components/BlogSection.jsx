import React, { useEffect, useState } from 'react';

export default function BlogSection() {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetch('/api/blogs')
      .then(r => r.json())
      .then(({ data }) => { if (mounted) { setData(data); setLoading(false); } })
      .catch(() => setLoading(false));
    return () => { mounted = false; };
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="grid md:grid-cols-3 gap-6">
        {data.map(b => (
          <article key={b.id} className="card overflow-hidden">
            {b.image && <img src={b.image} alt="" className="w-full h-40 object-cover"/>}
            <div className="p-4">
              <h3 className="font-semibold text-lg">{b.title}</h3>
              <p className="text-sm opacity-80 mt-1">{b.snippet}</p>
              <button className="mt-3 underline" onClick={()=>setOpen(b)}>Read More</button>
            </div>
          </article>
        ))}
      </div>
      {open && (
        <div className="fixed inset-0 bg-black/50 grid place-items-center p-4" onClick={()=>setOpen(null)}>
          <div className="bg-white max-w-xl w-full rounded p-6" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold">{open.title}</h3>
              <button onClick={()=>setOpen(null)} className="text-sm">Close</button>
            </div>
            <p className="mt-3 text-sm leading-6">{open.content}</p>
          </div>
        </div>
      )}
    </div>
  );
}

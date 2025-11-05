import React, { useEffect, useState } from 'react';

export default function Pledge() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [count, setCount] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const loadCount = () => {
    fetch('/api/pledges').then(r=>r.json()).then(({count})=>setCount(count)).catch(()=>{});
  };

  useEffect(() => { loadCount(); const t = setInterval(loadCount, 8000); return () => clearInterval(t); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true); setMessage('');
    try {
      const res = await fetch('/api/pledges', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ name, email }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setName(''); setEmail('');
      setMessage('Thanks for pledging!');
      setCount(data.count);
    } catch (e) {
      setMessage(e.message);
    } finally { setSubmitting(false); }
  };

  return (
    <div className="grid md:grid-cols-[1fr,1fr] gap-6 items-start">
      <form onSubmit={submit} className="card p-6">
        <div className="mb-4">
          <label className="block text-sm mb-1">Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Alex" required />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-1">Email</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="alex@example.com" required />
        </div>
        <button disabled={submitting} className="btn-primary disabled:opacity-60">{submitting? 'Submitting...' : 'I Pledge to Go Chemical-Free'}</button>
        {message && <div className="mt-3 text-sm">{message}</div>}
      </form>
      <div className="card p-6 text-center">
        <div className="text-6xl font-extrabold">{count}</div>
        <div className="mt-2">people have joined the movement</div>
      </div>
    </div>
  );
}

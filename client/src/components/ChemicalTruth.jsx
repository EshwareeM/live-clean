import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ChemicalTruth() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetch('/api/chemicals')
      .then(r => r.json())
      .then(({ data }) => { if (mounted) { setItems(data); setLoading(false); } })
      .catch(() => setLoading(false));
    return () => { mounted = false; };
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((c) => (
        <motion.div key={c.id} className="card p-5 group perspective" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="h-28 flex items-center justify-center mb-3">
            <div className="w-20 h-20 bg-mint rounded-full grid place-items-center border border-deep/10">
              <span className="text-sm text-center px-2">{c.category}</span>
            </div>
          </div>
          <div className="transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] min-h-[140px]">
            <div className="[backface-visibility:hidden]">
              <h3 className="font-semibold mb-2">Common Chemicals</h3>
              <ul className="list-disc list-inside text-sm space-y-1">
                {c.commonChemicals.map((cc, idx) => <li key={idx}>{cc}</li>)}
              </ul>
            </div>
            <div className="absolute inset-0 p-5 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <h3 className="font-semibold mb-2">Health Impact</h3>
              <p className="text-sm opacity-90">{c.impact}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

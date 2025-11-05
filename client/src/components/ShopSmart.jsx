import React, { useMemo, useState } from 'react';

const PRODUCTS = [
  { id:1, name:'Glass Water Bottle', price: 12.99, category:'Home' },
  { id:2, name:'Cast Iron Skillet', price: 39.99, category:'Food' },
  { id:3, name:'Herbal Shampoo Bar', price: 8.99, category:'Personal Care' },
  { id:4, name:'Vinegar Cleaner Kit', price: 6.50, category:'Home' },
  { id:5, name:'Stainless Lunch Box', price: 19.99, category:'Food' },
  { id:6, name:'Baking Soda Scrub', price: 4.99, category:'Home' },
];
const FILTERS = ['All', 'Home', 'Food', 'Personal Care'];

export default function ShopSmart() {
  const [filter, setFilter] = useState('All');
  const items = useMemo(() => filter==='All'? PRODUCTS: PRODUCTS.filter(p=>p.category===filter), [filter]);

  return (
    <div>
      <div className="flex gap-2 mb-6 flex-wrap">
        {FILTERS.map(f => (
          <button key={f} onClick={()=>setFilter(f)} className={`px-4 py-2 rounded-full border ${filter===f?'bg-deep text-white':'bg-card'}`}>{f}</button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(p => (
          <div key={p.id} className="card p-5">
            <div className="font-semibold">{p.name}</div>
            <div className="text-sm opacity-80">Category: {p.category}</div>
            <div className="mt-2">${p.price.toFixed(2)}</div>
            <div className="mt-3 text-xs inline-block px-2 py-1 rounded bg-mint border">Chemical-Free Certified</div>
          </div>
        ))}
      </div>
    </div>
  );
}

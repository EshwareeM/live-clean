import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-[1fr,auto] gap-6 items-center">
        <div className="text-sm">
          <div className="font-semibold">Live Clean</div>
          <div className="opacity-80">Minimizing Chemical Use in Daily Life</div>
          <nav className="mt-3 flex gap-4 text-sm">
            <a href="#truth" className="underline">Truth</a>
            <a href="#alternatives" className="underline">Alternatives</a>
            <a href="#calculator" className="underline">Calculator</a>
            <a href="#challenge" className="underline">Challenge</a>
            <a href="#pledge" className="underline">Pledge</a>
            <a href="#blog" className="underline">Blog</a>
            <a href="#shop" className="underline">Shop</a>
          </nav>
        </div>
        <div className="flex gap-3 justify-start md:justify-end">
          <a href="#" aria-label="Twitter" className="p-2 rounded-full border hover:bg-mint"><Twitter size={18}/></a>
          <a href="#" aria-label="Instagram" className="p-2 rounded-full border hover:bg-mint"><Instagram size={18}/></a>
          <a href="#" aria-label="Facebook" className="p-2 rounded-full border hover:bg-mint"><Facebook size={18}/></a>
        </div>
      </div>
      <div className="py-4 text-center text-xs opacity-70">© 2025 Live Clean</div>
    </footer>
  );
}

import React, { useRef } from 'react';
import Hero from './components/Hero.jsx';
import ChemicalTruth from './components/ChemicalTruth.jsx';
import Alternatives from './components/Alternatives.jsx';
import Calculator from './components/Calculator.jsx';
import DetoxChallenge from './components/DetoxChallenge.jsx';
import Pledge from './components/Pledge.jsx';
import BlogSection from './components/BlogSection.jsx';
import ShopSmart from './components/ShopSmart.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const nextRef = useRef(null);
  return (
    <div className="min-h-screen bg-mint text-deep">
      <Hero onStart={() => nextRef.current?.scrollIntoView({ behavior: 'smooth' })} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        <section ref={nextRef} id="truth" className="py-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">The Chemical Truth</h2>
          <p className="mb-8">Where do hidden chemicals lurk in everyday life?</p>
          <ChemicalTruth />
        </section>
        <section id="alternatives" className="py-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Clean Alternatives</h2>
          <Alternatives />
        </section>
        <section id="calculator" className="py-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Chemical Footprint Calculator</h2>
          <Calculator />
        </section>
        <section id="challenge" className="py-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">7-Day Detox Challenge</h2>
          <DetoxChallenge />
        </section>
        <section id="pledge" className="py-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Take the Pledge</h2>
          <Pledge />
        </section>
        <section id="blog" className="py-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Learn More</h2>
          <BlogSection />
        </section>
        <section id="shop" className="py-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Shop Smart (example)</h2>
          <ShopSmart />
        </section>
      </main>
      <Footer />
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { SprayCan, Droplet, Leaf, FlaskConical } from 'lucide-react';

export default function Hero({ onStart }) {
  const float = {
    animate: {
      y: [0, -12, 0],
      transition: { repeat: Infinity, duration: 3, ease: 'easeInOut' }
    }
  };
  return (
    <header className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-24 text-center">
        <motion.h1
          className="text-4xl sm:text-6xl font-extrabold mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Do you know how many chemicals touch you before breakfast?
        </motion.h1>
        <motion.p
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Discover and reduce hidden toxins in your daily routine.
        </motion.p>
        <motion.button
          onClick={onStart}
          className="btn-primary"
          whileTap={{ scale: 0.98 }}
        >
          Start My Clean Journey
        </motion.button>
      </div>
      <div className="absolute inset-0 pointer-events-none">
        <div className="max-w-6xl mx-auto h-full relative">
          <motion.div className="absolute top-6 left-6 text-deep/60" variants={float} animate="animate">
            <SprayCan size={48} />
          </motion.div>
          <motion.div className="absolute top-10 right-8 text-deep/60" variants={float} animate="animate" transition={{ delay: 0.2 }}>
            <Droplet size={48} />
          </motion.div>
          <motion.div className="absolute bottom-8 left-12 text-deep/60" variants={float} animate="animate" transition={{ delay: 0.4 }}>
            <Leaf size={48} />
          </motion.div>
          <motion.div className="absolute bottom-10 right-10 text-deep/60" variants={float} animate="animate" transition={{ delay: 0.6 }}>
            <FlaskConical size={48} />
          </motion.div>
        </div>
      </div>
    </header>
  );
}

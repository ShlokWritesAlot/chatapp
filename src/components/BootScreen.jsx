import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const bootSequence = [
  "Initializing ShravaniOS...",
  "Loading memories...",
  "Connecting to Spotify...",
  "Welcome back, beautiful."
];

export default function BootScreen({ onComplete }) {
  const [step, setStep] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (step < bootSequence.length) {
      const timer = setTimeout(() => {
        setStep(prev => prev + 1);
      }, 1200); // 1.2s per line
      return () => clearTimeout(timer);
    } else {
      setTimeout(() => setIsReady(true), 500);
    }
  }, [step]);

  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen bg-black text-[#ffb6c1] font-mono p-8 text-center crt">
      <div className="max-w-md w-full space-y-4">
        {bootSequence.slice(0, step).map((line, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-left text-lg md:text-xl drop-shadow-[0_0_5px_rgba(255,182,193,0.8)]"
          >
            {">"} {line}
          </motion.div>
        ))}
        {step < bootSequence.length && (
          <motion.div
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="text-left text-lg md:text-xl inline-block"
          >
            _
          </motion.div>
        )}
      </div>

      {isReady && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 px-8 py-3 bg-[#ff69b4] text-white rounded-none border-2 border-[#ffb6c1] hover:bg-[#ff1493] transition-colors shadow-[0_0_15px_rgba(255,105,180,0.6)] cursor-pointer"
          onClick={onComplete}
        >
          ENTER
        </motion.button>
      )}
    </div>
  );
}

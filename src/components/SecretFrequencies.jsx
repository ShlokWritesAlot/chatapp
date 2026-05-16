import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio } from 'lucide-react';

const stations = [
  { freq: 87.8, content: "Singing clips...", color: "from-pink-400 to-rose-400" },
  { freq: 92.4, content: "Emotional message: I miss you...", color: "from-purple-400 to-indigo-400" },
  { freq: 101.2, content: "Funny memories: Remember the spaghetti?", color: "from-yellow-300 to-orange-400" },
];

export default function SecretFrequencies() {
  const [frequency, setFrequency] = useState(88.0);

  const handleDrag = (event, info) => {
    // Map slider x to frequency range 87.0 - 108.0
    const newFreq = 87.0 + (info.point.x / 200) * (108.0 - 87.0);
    if (newFreq >= 87.0 && newFreq <= 108.0) {
      setFrequency(parseFloat(newFreq.toFixed(1)));
    }
  };

  const activeStation = stations.find(s => Math.abs(s.freq - frequency) < 0.5);

  return (
    <div className="flex flex-col items-center space-y-6">
      
      {/* Dial Display */}
      <div className="w-full bg-black/60 p-4 rounded-lg border-2 border-pink-400/50 shadow-inner">
        <div className="text-center mb-2">
          <span className="text-3xl font-bold font-mono text-pink-300 drop-shadow-[0_0_10px_rgba(255,105,180,0.8)]">
            {frequency.toFixed(1)}
          </span>
          <span className="text-sm text-pink-200 ml-1">FM</span>
        </div>
        
        {/* Slider Track */}
        <div className="relative h-12 bg-gray-900 rounded border border-gray-700 overflow-hidden mt-4">
          {/* Tick marks */}
          <div className="absolute inset-0 flex justify-between px-2 pt-1 opacity-50">
             {[...Array(11)].map((_, i) => (
               <div key={i} className="h-full flex flex-col items-center">
                 <div className="w-0.5 h-3 bg-pink-400/50"></div>
                 <div className="text-[8px] mt-1 text-pink-200/50">{87 + i * 2}</div>
               </div>
             ))}
          </div>

          <input
            type="range"
            min="87.0"
            max="108.0"
            step="0.1"
            value={frequency}
            onChange={(e) => setFrequency(parseFloat(e.target.value))}
            className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
          />

          {/* Indicator */}
          <motion.div 
            className="absolute top-0 bottom-0 w-1 bg-red-500 shadow-[0_0_10px_rgba(255,0,0,1)]"
            style={{ left: `${((frequency - 87) / 21) * 100}%` }}
          />
        </div>
      </div>

      {/* Secret Content Area */}
      <div className="w-full h-32 relative border border-dashed border-pink-300/40 rounded bg-black/30 flex items-center justify-center p-4">
        {activeStation ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full h-full rounded flex items-center justify-center text-center p-4 bg-gradient-to-br ${activeStation.color} text-white font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)]`}
          >
            {activeStation.content}
          </motion.div>
        ) : (
          <div className="text-pink-200/40 flex flex-col items-center animate-pulse">
            <Radio size={24} className="mb-2" />
            <span className="text-xs">Tuning into static...</span>
          </div>
        )}
      </div>

      <div className="text-xs text-pink-300/60 italic text-center">
        Hint: Try scanning around 87.8, 92.4, or 101.2
      </div>
    </div>
  );
}

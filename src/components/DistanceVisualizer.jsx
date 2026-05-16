import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CloudRain, Moon, Stars } from 'lucide-react';

export default function DistanceVisualizer() {
  const [time1, setTime1] = useState(new Date());
  const [time2, setTime2] = useState(new Date(new Date().getTime() + 1000 * 60 * 60 * 5)); // Mock +5 hours offset

  useEffect(() => {
    const timer = setInterval(() => {
      setTime1(new Date());
      setTime2(new Date(new Date().getTime() + 1000 * 60 * 60 * 5));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col space-y-6">
      
      {/* Title */}
      <div className="text-center">
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-purple-400 drop-shadow-[0_0_8px_rgba(255,182,193,0.8)]">
          Currently Connected
        </h3>
        <p className="text-xs text-pink-200/60 mt-1 italic">"Under the same moon"</p>
      </div>

      {/* Visualizer */}
      <div className="relative flex items-center justify-between px-4 py-8">
        {/* City 1 */}
        <div className="flex flex-col items-center z-10">
          <div className="w-16 h-16 rounded-full bg-pink-900/50 border-2 border-pink-400 flex flex-col items-center justify-center shadow-[0_0_15px_rgba(255,105,180,0.4)] backdrop-blur-sm">
            <span className="text-[10px] text-pink-200">HOME</span>
            <span className="font-bold text-white text-sm">{time1.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div className="mt-2 flex items-center space-x-1 text-xs text-pink-200 bg-black/40 px-2 py-1 rounded-full">
            <CloudRain size={12} />
            <span>18°C</span>
          </div>
        </div>

        {/* Connecting Line */}
        <div className="absolute left-20 right-20 h-0.5 bg-pink-500/30 flex items-center justify-center">
          <motion.div 
            className="w-full h-full bg-gradient-to-r from-transparent via-pink-400 to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
          <div className="absolute -top-6 text-xs text-pink-300 bg-black/60 px-2 py-0.5 rounded-full border border-pink-500/30">
            3,450 km
          </div>
        </div>

        {/* City 2 */}
        <div className="flex flex-col items-center z-10">
          <div className="w-16 h-16 rounded-full bg-purple-900/50 border-2 border-purple-400 flex flex-col items-center justify-center shadow-[0_0_15px_rgba(216,191,216,0.4)] backdrop-blur-sm">
            <span className="text-[10px] text-purple-200">AWAY</span>
            <span className="font-bold text-white text-sm">{time2.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div className="mt-2 flex items-center space-x-1 text-xs text-purple-200 bg-black/40 px-2 py-1 rounded-full">
            <Moon size={12} />
            <span>12°C</span>
          </div>
        </div>
      </div>

      {/* Animated Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-200/40"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1]
            }}
            transition={{
              repeat: Infinity,
              duration: 3 + Math.random() * 2,
              delay: Math.random() * 2
            }}
          >
            <Stars size={10} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

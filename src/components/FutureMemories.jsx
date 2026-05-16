import React from 'react';
import { Lock, Unlock } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const futures = [
  { id: 1, title: 'First zordaar makeout', locked: false, date: 'Soon...' },
  { id: 2, title: 'First Hug', locked: false, date: 'Soon...' },
  { id: 3, title: 'First Airport Hug', locked: false, date: 'Soon...' },
  { id: 4, title: 'First concert together and ill rail you there mwah', locked: false, date: 'Pending' },
  { id: 5, title: 'First Cafe Date', locked: false, date: 'Pending' },
  { id: 6, title: 'barish me gaane', locked: false, date: 'Pending' },
];

export default function FutureMemories() {
  return (
    <div className="flex flex-col h-full bg-white text-black font-sans win98-inset p-2">
      <div className="bg-pink-100 p-2 border-b border-pink-300 shadow-sm text-center mb-2">
        <h3 className="text-sm font-bold text-pink-900">
          Waiting for us...
        </h3>
        <p className="text-[10px] text-pink-600 italic">Things we'll do soon.</p>
      </div>

      <div className="space-y-2 flex-1 overflow-y-auto pr-1">
        {futures.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between p-2 win98-outset bg-gray-200 hover:bg-pink-200 group"
          >
            <div className="flex items-center space-x-3">
              <div className="p-1 bg-white win98-inset flex items-center justify-center">
                <Unlock size={14} className="text-pink-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-800 leading-tight pr-2">
                  {item.title}
                </span>
                <span className="text-[9px] text-gray-500">{item.date}</span>
              </div>
            </div>
            
            <span className="text-[9px] font-bold text-pink-500 opacity-0 group-hover:opacity-100 transition-opacity italic whitespace-nowrap">
              Ready!
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

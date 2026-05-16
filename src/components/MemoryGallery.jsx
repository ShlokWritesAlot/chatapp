import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import clsx from 'clsx';

const pictures = [
  { id: 101, type: 'image', title: 'HOW IS SHE REAL', src: '/media/2a167c54-a1ed-4dea-b875-f1ad3e6e3a87.png', description: 'HOW IS SHE EVEN REAL' },
  { id: 102, type: 'image', title: 'GOD TOOK HIS TIME', src: '/media/5f8bdd13-d68d-426c-a781-f2b7e5b23b1a.jfif', description: 'GOD DEFINITELY SPENT EXTRA TIME ON HER' },
  { id: 103, type: 'image', title: 'SCREAMING CRYING', src: '/media/9ca75668-1010-4d35-b9c9-06a6b716cf11.jfif', description: 'SCREAMING CRYING THROWING UP SHES SO PRETTY' },
  { id: 104, type: 'image', title: 'JAW DROPPED', src: '/media/Screenshot 2026-05-16 140015.png', description: 'MY JAW IS OFFICIALLY ON THE FLOOR' },
  { id: 105, type: 'image', title: 'OBSESSED', src: '/media/Screenshot 2026-05-16 140050.png', description: 'IM LITERALLY SO OBSESSED WITH HER' },
  { id: 106, type: 'image', title: 'MUSE', src: '/media/Screenshot 2026-05-16 140442.png', description: 'A LITERAL MUSE AND SHES MINE' },
  { id: 107, type: 'image', title: 'ETHEREAL', src: '/media/Screenshot 2026-05-16 140809.png', description: 'ACTUALLY ETHEREAL WOW' },
  { id: 108, type: 'image', title: 'MY WHOLE WORLD', src: '/media/Screenshot 2026-05-16 140820.png', description: 'MY ENTIRE WORLD IN ONE PICTURE' },
  { id: 109, type: 'image', title: 'SWAG SINCE DAY 1', src: '/media/Screenshot 2026-05-16 140932.png', description: 'A LITERAL ICON TBH' },
  { id: 110, type: 'image', title: 'MY FAVORITE', src: '/media/Screenshot 2026-05-16 141158.png', description: 'THE MOST GORGEOUS GIRL TO EVER EXIST' },
  { id: 111, type: 'image', title: 'LUCKY AF', src: '/media/Screenshot 2026-05-16 141232.png', description: 'HOW DID I GET SO LUCKY FR' },
];

const reels = [
  { id: 201, type: 'video', title: 'ANGEL VOICE', src: '/media/Video-275.mp4', description: 'HER VOICE CURES MY DEPRESSION' },
  { id: 202, type: 'video', title: 'MELTING', src: '/media/Video-321.mp4', description: 'I AM ACTIVELY MELTING RN' },
  { id: 203, type: 'video', title: 'BUTTERFLIES', src: '/media/Video-554.mp4', description: 'GIVES ME INFINITE BUTTERFLIES EVERY TIME' },
  { id: 204, type: 'video', title: 'REPEATING', src: '/media/Video-798.mp4', description: 'HAVE WATCHED THIS 500 TIMES ALREADY' },
  { id: 205, type: 'video', title: 'MISSING HER', src: '/media/Video-880.mp4', description: 'PHYSICALLY YEARNING TO HUG HER RN' },
];

export default function MemoryGallery() {
  const [selectedId, setSelectedId] = useState(null);
  const [activeTab, setActiveTab] = useState('pictures'); // 'pictures' or 'reels'

  const currentMedia = activeTab === 'pictures' ? pictures : reels;
  const allMedia = [...pictures, ...reels];

  return (
    <div className="h-full relative flex flex-col p-2 win98-inset bg-white">
      
      {/* Tabs */}
      <div className="flex space-x-2 mb-4 border-b border-gray-300 pb-2">
        <button 
          onClick={() => setActiveTab('pictures')}
          className={clsx(
            "px-4 py-1 text-sm font-bold border-2",
            activeTab === 'pictures' 
              ? "bg-pink-100 border-pink-400 text-pink-700 shadow-inner" 
              : "win98-outset text-black hover:bg-gray-100"
          )}
        >
          Favorite Pictures
        </button>
        <button 
          onClick={() => setActiveTab('reels')}
          className={clsx(
            "px-4 py-1 text-sm font-bold border-2",
            activeTab === 'reels' 
              ? "bg-pink-100 border-pink-400 text-pink-700 shadow-inner" 
              : "win98-outset text-black hover:bg-gray-100"
          )}
        >
          Favorite Reels
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6 overflow-y-auto overflow-x-hidden p-2 flex-1">
        {currentMedia.map((mem, i) => (
          <motion.div
            key={mem.id}
            layoutId={`card-${mem.id}`}
            onClick={() => setSelectedId(mem.id)}
            whileHover={{ scale: 1.05, zIndex: 10 }}
            className="cursor-pointer bg-white p-2 pb-6 shadow-[2px_2px_5px_rgba(0,0,0,0.3)] border border-gray-200 relative group"
            style={{ rotate: i % 2 === 0 ? '-2deg' : '2deg' }}
          >
            {/* Polaroid Photo area */}
            <div className="aspect-square bg-gray-200 overflow-hidden border border-gray-300 relative flex items-center justify-center">
              {mem.type === 'image' ? (
                <img src={mem.src} alt={mem.title} className="w-full h-full object-cover object-top filter contrast-110" />
              ) : (
                <video src={mem.src} className="w-full h-full object-cover filter contrast-110 bg-black" muted loop autoPlay playsInline />
              )}
              {/* Cute stickers */}
              {i % 3 === 0 && <Heart className="absolute top-1 left-1 text-pink-400 drop-shadow-sm" fill="currentColor" size={16} />}
            </div>
            {/* Handwriting text */}
            <div className="absolute bottom-1 w-full text-center left-0">
              <span className="font-['Comic_Sans_MS',_cursive] text-pink-600 text-xs font-bold">
                {mem.title}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-[99999] bg-black/70 flex items-center justify-center p-8 backdrop-blur-sm"
          >
            <motion.div
              layoutId={`card-${selectedId}`}
              className="bg-white p-3 pb-10 shadow-2xl relative max-w-lg w-full"
              onClick={e => e.stopPropagation()}
            >
              {(() => {
                const item = allMedia.find(m => m.id === selectedId);
                return (
                  <>
                    <div className="w-full max-h-[70vh] bg-gray-200 border border-gray-300 flex justify-center overflow-hidden">
                      {item.type === 'image' ? (
                        <img src={item.src} className="max-w-full max-h-[70vh] object-contain" />
                      ) : (
                        <video src={item.src} controls autoPlay className="max-w-full max-h-[70vh] object-contain bg-black" />
                      )}
                    </div>
                    <div className="absolute bottom-2 w-full text-center left-0 px-4">
                      <p className="font-['Comic_Sans_MS',_cursive] text-pink-600 font-bold">{item.description}</p>
                    </div>
                    <button 
                      className="absolute -top-3 -right-3 w-8 h-8 bg-pink-500 border-2 border-white rounded-full text-white flex items-center justify-center shadow-lg hover:bg-pink-600 font-bold"
                      onClick={() => setSelectedId(null)}
                    >
                      X
                    </button>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

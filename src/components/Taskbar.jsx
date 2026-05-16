import React, { useState, useEffect } from 'react';
import clsx from 'clsx';

export default function Taskbar({ windows, activeWindow, toggleWindow, bringToFront }) {
  const [time, setTime] = useState(new Date());
  const [isStartOpen, setIsStartOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Start Menu Popup */}
      {isStartOpen && (
        <div className="absolute bottom-8 left-0 w-48 win98-outset bg-gray-200 z-[99999] flex flex-col p-1">
          <div className="flex bg-gray-400 p-2 items-end justify-center w-6 mr-1" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
             <span className="font-bold text-white text-xs">Windows 98</span>
          </div>
          <div className="flex-1 flex flex-col space-y-1">
            <button 
              className="flex items-center space-x-2 p-1 hover:bg-pink-700 hover:text-white text-left w-full text-xs"
              onClick={() => { toggleWindow('gallery'); setIsStartOpen(false); bringToFront('gallery'); }}
            >
              <img src="/media/icon_folder.png" className="w-6 h-6" style={{ imageRendering: 'pixelated' }} />
              <span>Shravani.exe</span>
            </button>
            <button 
              className="flex items-center space-x-2 p-1 hover:bg-pink-700 hover:text-white text-left w-full text-xs"
              onClick={() => { toggleWindow('radio'); setIsStartOpen(false); bringToFront('radio'); }}
            >
              <img src="/media/icon_cd.png" className="w-6 h-6" style={{ imageRendering: 'pixelated' }} />
              <span>Spotify Player</span>
            </button>
            <button 
              className="flex items-center space-x-2 p-1 hover:bg-pink-700 hover:text-white text-left w-full text-xs"
              onClick={() => { toggleWindow('chat'); setIsStartOpen(false); bringToFront('chat'); }}
            >
              <img src="/media/icon_mail.png" className="w-6 h-6" style={{ imageRendering: 'pixelated' }} />
              <span>Messages w/ Baiko</span>
            </button>
            <button 
              className="flex items-center space-x-2 p-1 hover:bg-pink-700 hover:text-white text-left w-full text-xs"
              onClick={() => { toggleWindow('future'); setIsStartOpen(false); bringToFront('future'); }}
            >
              <img src="/media/icon_photos.png" className="w-6 h-6" style={{ imageRendering: 'pixelated' }} />
              <span>Future Memories</span>
            </button>
            <button 
              className="flex items-center space-x-2 p-1 hover:bg-pink-700 hover:text-white text-left w-full text-xs"
              onClick={() => { toggleWindow('letter'); setIsStartOpen(false); bringToFront('letter'); }}
            >
              <img src="/media/icon_mail.png" className="w-6 h-6" style={{ imageRendering: 'pixelated' }} />
              <span>letter.txt</span>
            </button>
            <button 
              className="flex items-center space-x-2 p-1 hover:bg-pink-700 hover:text-white text-left w-full text-xs"
              onClick={() => { toggleWindow('ivy'); setIsStartOpen(false); bringToFront('ivy'); }}
            >
              <img src="/media/icon_cd.png" className="w-6 h-6" style={{ imageRendering: 'pixelated' }} />
              <span>Music: Ivy</span>
            </button>
          </div>
        </div>
      )}

      {/* Taskbar */}
      <div className="absolute bottom-0 left-0 w-full h-8 win98-outset flex items-center justify-between px-1 z-[99999] bg-[#c0c0c0]">
        
        {/* Start Button & Window Tabs */}
        <div className="flex items-center h-full space-x-1 py-1">
          <button 
            onClick={() => setIsStartOpen(!isStartOpen)}
            className={clsx(
              "flex items-center space-x-1 px-2 h-full font-bold text-black bg-gray-200",
              isStartOpen ? "win98-inset" : "win98-outset active:win98-inset"
            )}
          >
            <img src="/media/icon_computer.png" alt="start" className="w-4 h-4" style={{ imageRendering: 'pixelated' }} />
            <span>Start</span>
          </button>

          <div className="w-0.5 h-full bg-gray-500 mx-1 border-r border-white"></div>

          {windows.map(win => {
            if (!win.isOpen) return null;
            const isActive = activeWindow === win.id;
            return (
              <button
                key={win.id}
                onClick={() => {
                  if (isActive) {
                    toggleWindow(win.id);
                  } else {
                    bringToFront(win.id);
                  }
                }}
                className={clsx(
                  "flex items-center space-x-1 px-2 h-full text-xs text-black transition-colors min-w-[100px] max-w-[150px]",
                  isActive 
                    ? "bg-gray-300 win98-inset font-bold" 
                    : "win98-outset bg-gray-200 hover:bg-gray-100"
                )}
              >
                {win.icon && <span className="opacity-80 scale-75">{win.icon}</span>}
                <span className="truncate">{win.title}</span>
              </button>
            )
          })}
        </div>

        {/* System Tray */}
        <div className="flex items-center h-5 px-2 space-x-2 win98-inset bg-gray-200 text-black text-xs mr-1">
          <img src="https://win98icons.alexmeub.com/icons/png/loudspeaker_rays-0.png" alt="volume" className="w-3 h-3" />
          <div>
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </>
  );
}

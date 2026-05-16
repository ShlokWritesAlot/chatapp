import React, { useState, useRef, useEffect } from 'react';
import Taskbar from './Taskbar';
import Window from './Window';
import clsx from 'clsx';

// Window Contents
import RadioPlayer from './RadioPlayer';
import MemoryGallery from './MemoryGallery';
import Chatroom from './Chatroom';
import FutureMemories from './FutureMemories';
import SecretLetter from './SecretLetter';

const IconImage = ({ src, className }) => <img src={src} className={clsx("w-8 h-8", className)} alt="icon" style={{ imageRendering: 'pixelated' }} />;

const initialWindows = [
  { id: 'gallery', title: 'Shravani.exe', icon: <IconImage src="/media/icon_folder.png" />, Component: MemoryGallery, isOpen: true, defaultPos: { x: 50, y: 50 }, width: 'w-[600px]', height: 'h-[500px]' },
  { id: 'radio', title: 'Spotify Player', icon: <IconImage src="/media/icon_cd.png" />, Component: RadioPlayer, isOpen: false, defaultPos: { x: 100, y: 100 }, width: 'w-[350px]', height: 'h-auto' },
  { id: 'chat', title: 'Messages w/ Baiko', icon: <IconImage src="/media/icon_mail.png" />, Component: Chatroom, isOpen: false, defaultPos: { x: 600, y: 50 }, width: 'w-80', height: 'h-[450px]' },
  { id: 'future', title: 'Future Memories', icon: <IconImage src="/media/icon_photos.png" />, Component: FutureMemories, isOpen: false, defaultPos: { x: 150, y: 300 }, width: 'w-72', height: 'h-auto' },
  { id: 'letter', title: 'letter.txt ♥', icon: <IconImage src="/media/icon_mail.png" />, Component: SecretLetter, isOpen: false, defaultPos: { x: 280, y: 120 }, width: 'w-[480px]', height: 'h-[420px]' },
];

export default function Desktop() {
  const [windows, setWindows] = useState(initialWindows);
  const [activeWindow, setActiveWindow] = useState('gallery');
  const [showPopup, setShowPopup] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(true);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play().catch(e => console.log("Autoplay blocked"));
      setMusicPlaying(true);
    } else {
      audioRef.current.pause();
      setMusicPlaying(false);
    }
  };

  // Try to play as soon as there is any click on the document
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (audioRef.current && musicPlaying) {
        audioRef.current.play().catch(e => console.log("Autoplay still blocked"));
      }
    };
    window.addEventListener('click', handleFirstInteraction, { once: true });
    return () => window.removeEventListener('click', handleFirstInteraction);
  }, [musicPlaying]);

  const toggleWindow = (id) => {
    setWindows(prev => prev.map(win => {
      if (win.id === id) {
        const willOpen = !win.isOpen;
        if (willOpen) setActiveWindow(id);
        return { ...win, isOpen: willOpen };
      }
      return win;
    }));
  };

  const bringToFront = (id) => {
    setActiveWindow(id);
  };

  const closeWindow = (id) => {
    setWindows(prev => prev.map(win => win.id === id ? { ...win, isOpen: false } : win));
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ fontFamily: "'VT323', monospace" }}>

      {/* Y2K Wallpaper Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img src="/media/bg_y2k.png" className="w-full h-full object-cover" alt="bg" style={{ imageRendering: 'auto' }} />

        {/* Film grain overlay for retro feel */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }} />

        {/* Her photo framed center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="w-[320px] h-[320px] rounded-full overflow-hidden"
              style={{
                border: '12px solid white',
                boxShadow: '0 0 40px rgba(255,20,147,1), 0 0 80px rgba(255,105,180,0.6)',
              }}
            >
              <img
                src="/media/Screenshot 2026-05-16 140809.png"
                alt="Shravani"
                className="w-full h-full object-cover"
                style={{ filter: 'sepia(20%) hue-rotate(300deg) saturate(140%) brightness(108%)' }}
              />
              <div className="absolute inset-0 bg-pink-400 mix-blend-color opacity-20 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Kuromi - Updated left one as requested */}
        <img src="/media/kuromi2.png" alt="kuromi"
          className="absolute left-[5%] top-[18%] w-40 h-40 object-contain z-20"
          style={{
            animation: 'float 3s ease-in-out infinite',
          }}
        />
        <img src="/media/kuromi_princess_t.png" alt="kuromi princess"
          className="absolute right-[5%] bottom-[18%] w-44 h-44 object-contain z-20"
          style={{
            animation: 'float-flip 3.5s ease-in-out infinite 0.5s',
          }}
        />
      </div>

      {/* Local Background Audio */}
      <audio
        ref={audioRef}
        src="/media/raindance.mp3"
        loop
      />

      {/* Float animation keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
        .scale-x-[-1] { transform: scaleX(-1); }
        @keyframes float-flip {
          0%, 100% { transform: scaleX(-1) translateY(0px); }
          50% { transform: scaleX(-1) translateY(-18px); }
        }
      `}</style>

      {/* Floating music indicator */}
      <div
        className="absolute bottom-10 right-4 z-[9999] cursor-pointer select-none"
        onClick={toggleMusic}
        title={musicPlaying ? 'Pause Ivy' : 'Play Ivy'}
        style={{
          background: 'linear-gradient(to right, #cc007a, #ff1493)',
          border: '2px solid #fff',
          borderRightColor: '#000',
          borderBottomColor: '#000',
          boxShadow: 'inset -1px -1px #808080, inset 1px 1px #fff',
          padding: '3px 8px',
          fontFamily: "'VT323', monospace",
          fontSize: 14,
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: 5,
        }}
      >
        <span style={{ fontSize: 12 }}>{musicPlaying ? '🔊' : '🔇'}</span>
        <span>Music: Dave - Raindance</span>
      </div>

      {/* ===== "do you love me?" popup ===== */}
      {showPopup && (
        <div className="absolute z-[99998] pointer-events-auto" style={{ top: '30%', left: '50%', transform: 'translateX(-50%)' }}>
          <div style={{
            background: '#e87cc3',
            border: '2px solid #fff',
            borderRightColor: '#000',
            borderBottomColor: '#000',
            boxShadow: 'inset -1px -1px #808080, inset 1px 1px #fff, 3px 3px 0 #000',
            width: 340,
            fontFamily: "'VT323', monospace",
          }}>
            {/* Title bar */}
            <div style={{
              background: 'linear-gradient(to right, #cc007a, #ff1493)',
              padding: '2px 4px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between'
            }}>
              <div style={{ color: 'white', fontSize: 16, display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ letterSpacing: '-2px' }}>♥♥♥</span>
              </div>
              <button onClick={() => setShowPopup(false)} style={{
                width: 16, height: 14, background: '#c0c0c0', border: '1px solid #fff',
                borderRightColor: '#000', borderBottomColor: '#000', fontSize: 9,
                fontWeight: 'bold', cursor: 'pointer', color: '#cc0000'
              }}>✕</button>
            </div>

            {/* Body */}
            <div style={{ padding: '16px 20px 12px', background: '#f0b8d8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                {/* Pixel heart */}
                <div style={{ fontSize: 36, color: '#ff1493', textShadow: '2px 2px 0 #fff' }}>♥</div>
                <span style={{ fontSize: 22, color: '#4a0030', fontWeight: 'bold' }}>do you love him ?</span>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                {['Yes', 'Sure !', 'of course I do'].map((btn) => (
                  <button key={btn} onClick={() => setShowPopup(false)} style={{
                    background: '#e8c0d8',
                    border: '2px solid #fff',
                    borderRightColor: '#000',
                    borderBottomColor: '#000',
                    boxShadow: 'inset -1px -1px #808080, inset 1px 1px #fff',
                    padding: '4px 12px',
                    fontSize: 18,
                    fontFamily: "'VT323', monospace",
                    cursor: 'pointer',
                    color: '#4a0030',
                  }}
                    onMouseOver={e => e.target.style.background = '#ff69b4'}
                    onMouseOut={e => e.target.style.background = '#e8c0d8'}
                  >
                    {btn}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Icons */}
      <div className="absolute top-4 left-4 flex flex-col space-y-6 z-10">
        
        {windows.map(win => (
          <div
            key={win.id}
            className="flex flex-col items-center w-20 cursor-pointer group"
            onClick={() => {
              if (!win.isOpen) toggleWindow(win.id);
              bringToFront(win.id);
            }}
          >
            <div className="mb-1 filter drop-shadow-md">
              {React.cloneElement(win.icon, { className: "w-10 h-10" })}
            </div>
            <span className="text-white text-[11px] leading-tight text-center font-medium px-1 bg-pink-500/80 border border-dotted border-transparent group-hover:border-white w-full break-words">
              {win.title}
            </span>
          </div>
        ))}
      </div>

      {/* Render Open Windows */}
      {windows.map(win => (
        <Window
          key={win.id}
          id={win.id}
          title={win.title}
          icon={win.icon}
          isOpen={win.isOpen}
          isActive={activeWindow === win.id}
          onClose={() => closeWindow(win.id)}
          onFocus={() => bringToFront(win.id)}
          defaultPosition={win.defaultPos}
          width={win.width}
          height={win.height}
        >
          <win.Component />
        </Window>
      ))}

      {/* Taskbar */}
      <Taskbar
        windows={windows}
        activeWindow={activeWindow}
        toggleWindow={toggleWindow}
        bringToFront={bringToFront}
      />
    </div>
  );
}

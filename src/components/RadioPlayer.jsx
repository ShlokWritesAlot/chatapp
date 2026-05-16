import React from 'react';

export default function RadioPlayer() {
  return (
    <div className="flex flex-col h-full bg-[#1db954]/10 p-2 border border-green-300">
      <div className="flex justify-between items-center bg-green-200 border-b border-green-300 p-2 mb-2">
        <span className="font-bold text-green-900 font-sans text-sm">
          songs for my baiko&lt;3
        </span>
        <a 
          href="https://open.spotify.com/playlist/5G1NIXcl9zGuLALVCdReyR" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded shadow"
        >
          Open App
        </a>
      </div>
      <div className="flex-1 w-full h-[352px]">
        <iframe
          style={{ borderRadius: '12px' }}
          src="https://open.spotify.com/embed/playlist/5G1NIXcl9zGuLALVCdReyR?utm_source=generator&theme=0"
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen=""
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

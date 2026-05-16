import React from 'react';

const LETTER = `Hi, I love you.

Yes I made this stupid little website
but I really love you, I never thought I'd be this in love and attached to anyone ever again but honestly 

This is stronger and warmer than anything I've ever felt

I wish I could just hold you forever, hide you in my arms and take u somewhere far

everything about you feels like warmth and home

Your voice, the way you talk to me, your eyes, your lips 

I wish I could just keep you happy for the rest of my life and make sure you never have to second guess anything

Mwah<3`;

export default function SecretLetter() {
  return (
    <div className="h-full flex flex-col" style={{ fontFamily: "'VT323', monospace", background: '#fffef0' }}>
      
      {/* Fake Notepad Menu */}
      <div className="flex text-xs border-b border-gray-300 bg-gray-100 px-1 py-0.5 gap-4 text-gray-700">
        <span className="cursor-default hover:bg-blue-700 hover:text-white px-1">File</span>
        <span className="cursor-default hover:bg-blue-700 hover:text-white px-1">Edit</span>
        <span className="cursor-default hover:bg-blue-700 hover:text-white px-1">View</span>
      </div>

      {/* Letter Content */}
      <div className="flex-1 p-4 overflow-y-auto" style={{ fontSize: 18, lineHeight: 1.7, color: '#2d0a1f', whiteSpace: 'pre-wrap', letterSpacing: '0.3px' }}>
        <div className="text-center mb-6">
          <span style={{ fontSize: 28, color: '#ff1493' }}>♥ for shravani ♥</span>
        </div>
        {LETTER}
      </div>

      {/* Fake status bar */}
      <div className="text-[10px] text-gray-500 border-t border-gray-300 px-2 py-0.5 bg-gray-100" style={{ fontFamily: 'Tahoma, sans-serif' }}>
        Ln 1, Col 1
      </div>
    </div>
  );
}

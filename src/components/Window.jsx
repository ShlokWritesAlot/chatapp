import React, { useRef } from 'react';
import Draggable from 'react-draggable';
import clsx from 'clsx';

export default function Window({
  id,
  title,
  icon,
  children,
  isOpen,
  isActive,
  onClose,
  onFocus,
  defaultPosition = { x: 50, y: 50 },
  width = "w-96",
  height = "h-auto"
}) {
  const nodeRef = useRef(null);

  if (!isOpen) return null;

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".drag-handle"
      defaultPosition={defaultPosition}
      onMouseDown={onFocus}
      bounds="parent"
    >
      <div
        ref={nodeRef}
        className={clsx(
          "absolute flex flex-col",
          width, height,
          isActive ? "z-50" : "z-10"
        )}
        style={{
          pointerEvents: 'auto',
          border: '2px solid #fff',
          borderRightColor: '#000',
          borderBottomColor: '#000',
          boxShadow: 'inset -1px -1px #808080, inset 1px 1px #dfdfdf, 2px 2px 0 #000',
          background: '#c0c0c0',
        }}
        onClick={onFocus}
      >
        {/* Hot Pink Win98 Title Bar */}
        <div
          className="drag-handle flex items-center justify-between px-1 py-0.5"
          style={{
            background: isActive
              ? 'linear-gradient(to right, #cc007a, #ff1493, #ff69b4)'
              : 'linear-gradient(to right, #888, #aaa)',
            cursor: 'grab',
          }}
        >
          <div className="flex items-center space-x-1 font-bold text-sm text-white tracking-wide drop-shadow-sm" style={{ fontFamily: "'VT323', monospace", fontSize: '16px' }}>
            {/* Pixel hearts in title bar */}
            <span style={{ fontSize: '12px', letterSpacing: '-1px' }}>♥♥♥</span>
            {icon && <span className="ml-1">{icon}</span>}
            <span className="ml-1">{title}</span>
          </div>
          <div className="flex items-center space-x-0.5">
            <button
              style={{ width: 16, height: 14, background: '#c0c0c0', border: '1px solid #fff', borderRightColor: '#000', borderBottomColor: '#000', fontSize: 9, fontWeight: 'bold', cursor: 'pointer', lineHeight: 1 }}
            >
              _
            </button>
            <button
              style={{ width: 16, height: 14, background: '#c0c0c0', border: '1px solid #fff', borderRightColor: '#000', borderBottomColor: '#000', fontSize: 9, fontWeight: 'bold', cursor: 'pointer', lineHeight: 1 }}
            >
              □
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onClose(); }}
              style={{ width: 16, height: 14, background: '#c0c0c0', border: '1px solid #fff', borderRightColor: '#000', borderBottomColor: '#000', fontSize: 9, fontWeight: 'bold', cursor: 'pointer', lineHeight: 1, color: '#cc0000' }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div
          className="flex-1 overflow-auto"
          style={{
            margin: 2,
            border: '1px solid #808080',
            borderRightColor: '#dfdfdf',
            borderBottomColor: '#dfdfdf',
            background: '#fff',
          }}
        >
          {children}
        </div>
      </div>
    </Draggable>
  );
}

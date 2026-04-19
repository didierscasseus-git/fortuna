import React from 'react';

export default function Spacer() {
  return (
    <div 
      className="p-3 my-2 border-t border-white/5 bg-gradient-to-r from-white/5 to-transparent flex items-center justify-center opacity-40 select-none pointer-events-none"
      aria-hidden="true"
    >
      <div className="w-1 h-1 rounded-full bg-indigo-500/30 mx-1" />
      <div className="w-1 h-1 rounded-full bg-indigo-500/30 mx-1" />
      <div className="w-1 h-1 rounded-full bg-indigo-500/30 mx-1" />
    </div>
  );
}

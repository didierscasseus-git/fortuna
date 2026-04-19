import React from 'react';
import { motion as Motion } from 'framer-motion';
import { ROOMS } from './Sidebar';

interface BottomNavProps {
  activeRoom: string;
  onRoomChange: (id: string) => void;
}

/**
 * BottomNav: iOS-optimized mobile navigation.
 * Uses the primary rooms from the "Main Stage".
 */
export default function BottomNav({ activeRoom, onRoomChange }: BottomNavProps) {
  // Only show the 4 most important rooms in the bottom bar for clarity
  const primaryRooms = [
    { id: 'announcements', label: 'News', icon: '📢' },
    { id: 'lounge', label: 'Lounge', icon: '💎' },
    { id: 'introductions', label: 'Network', icon: '🤝' },
    { id: 'finance', label: 'Finance', icon: '💰' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden glass-alt border-t border-white/5 pb-safe">
      <div className="flex items-center justify-around h-16">
        {primaryRooms.map((room) => {
          const isActive = activeRoom === room.id;
          return (
            <button
              key={room.id}
              onClick={() => onRoomChange(room.id)}
              className="flex flex-col items-center justify-center w-full h-full relative"
            >
              <Motion.span 
                animate={{ 
                  scale: isActive ? 1.1 : 1,
                  color: isActive ? "#c8a85f" : "#8a8276"
                }}
                className="text-xl"
              >
                {room.icon}
              </Motion.span>
              <span className={`text-[10px] uppercase tracking-widest mt-1 ${isActive ? 'text-[#c8a85f] font-semibold' : 'text-[#8a8276]'}`}>
                {room.label}
              </span>
              
              {isActive && (
                <Motion.div 
                  layoutId="bottom-indicator"
                  className="absolute -top-px left-1/4 right-1/4 h-[2px] bg-[#c8a85f]"
                />
              )}
            </button>
          );
        })}
      </div>
      
      <style>{`
        .glass-alt {
          background: rgba(8, 7, 7, 0.8);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }
        .pb-safe {
          padding-bottom: env(safe-area-inset-bottom);
        }
      `}</style>
    </nav>
  );
}

import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Login from './components/Auth/Login';
import Onboarding from './components/Auth/Onboarding';
import Sidebar from './components/Layout/Sidebar';
import ChatRoom from './components/Chat/ChatRoom';
import { FounderControl } from './components/Admin/FounderControl';
import Bootloader from './components/Layout/Bootloader';
import BottomNav from './components/Layout/BottomNav';
import './index.css';

/**
 * App: The "Executive Choice" Architecture
 * Unified PWA structure with seamless boot sequence.
 */
export default function App() {
  const { user, profile, loading } = useAuth();
  const [activeRoom, setActiveRoom] = useState('lounge');
  const [booting, setBooting] = useState(true);

  // Sync loading state with Bootloader duration
  useEffect(() => {
    if (!loading) {
      // Small buffer for smoother entry
      const timer = setTimeout(() => setBooting(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (booting) {
    return <Bootloader onComplete={() => setBooting(false)} />;
  }

  // Auth Gates
  if (!user) return <Login />;
  if (!profile?.onboardingComplete) return <Onboarding />;

  return (
    <div className="app-layout">
      {/* Structural Desktop Navigation */}
      <Sidebar activeRoom={activeRoom} onRoomChange={setActiveRoom} />

      {/* Main Professional Surface */}
      <main className="app-main">
        {activeRoom === 'founder-control' ? (
          <FounderControl />
        ) : (
          <ChatRoom roomId={activeRoom} />
        )}
      </main>

      {/* Mobile-First Navigation Layer */}
      <BottomNav activeRoom={activeRoom} onRoomChange={setActiveRoom} />
    </div>
  );
}

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { GlassCard, Spacer } from '../UI';
import './FounderControl.css';

export const FounderControl: React.FC = () => {
  const { user } = useAuth();
  const [announcement, setAnnouncement] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcement.trim()) return;
    
    setIsSending(true);
    // Mocking a network request
    setTimeout(() => {
      console.log('Broadcast Sent:', announcement);
      setAnnouncement('');
      setIsSending(false);
      alert('Global Announcement Deployed Successfully.');
    }, 800);
  };

  return (
    <div className="founder-control-container fade-in">
      <header className="control-header">
        <h1 className="room-title">
          <span className="gold-accent">Founder</span> Controls
        </h1>
        <p className="room-subtitle">Network Administration & Global Operations</p>
      </header>
      
      <Spacer size="md" />

      <div className="control-grid">
        <GlassCard className="control-panel">
          <h2 className="panel-title">Global Communications</h2>
          <p className="panel-desc">Deploy high-priority announcements to all network participants. Overrides room notifications.</p>
          
          <form onSubmit={handleBroadcast} className="broadcast-form">
            <textarea
              className="gold-input broadcast-textarea"
              placeholder="Draft your global announcement here..."
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              rows={5}
              required
            />
            <button 
              type="submit" 
              className="gold-button"
              disabled={isSending || !announcement.trim()}
            >
              {isSending ? 'Deploying...' : 'Deploy Broadcast'}
            </button>
          </form>
        </GlassCard>

        <div className="control-sidebar">
          <GlassCard className="control-panel">
            <h2 className="panel-title">Protocol Controls</h2>
            <div className="action-list">
              <button className="outline-button w-full">Network Slow Mode</button>
              <button className="outline-button w-full">Edit Code of Conduct</button>
              <button className="outline-button w-full">System Maintenance</button>
            </div>
          </GlassCard>
          
          <Spacer size="sm" />

          <GlassCard className="control-panel">
            <h2 className="panel-title">Network Registry</h2>
            <div className="registry-stats">
              <div className="stat-block">
                <span className="stat-val gold-accent">1</span>
                <span className="stat-label">Active Founders</span>
              </div>
              <div className="stat-block">
                <span className="stat-val gold-accent">24</span>
                <span className="stat-label">Vetted Members</span>
              </div>
            </div>
            <button className="outline-button mt-lg w-full">View Member Directory</button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

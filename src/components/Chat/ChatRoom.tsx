import React, { useState, useEffect, useRef } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { sendMessage, subscribeToMessages } from '../../services/chatService';
import { useAuth } from '../../context/AuthContext';
import './ChatRoom.css';

interface Message {
  id: string;
  uid: string;
  displayName: string;
  primaryField?: string;
  text: string;
  createdAt: any;
}

interface ChatRoomProps {
  roomId: string;
}

const ROOM_META: Record<string, any> = {
  announcements: { label: 'Announcements', icon: '📢', description: 'Official FORTUNA updates. Admin-posted only.', adminOnly: true },
  introductions: { label: 'Member Introductions', icon: '🤝', description: 'Introduce yourself to the network using the member template.' },
  lounge: { label: 'General Lounge', icon: '💎', description: 'The main water cooler. Open conversation.' },
  realestate: { label: 'Investors & Real Estate', icon: '🏛️', description: 'Capital partners, agents, and market discussions.' },
  entrepreneurs: { label: 'Entrepreneurs & Agencies', icon: '🚀', description: 'Founders, project leaders, and business scaling.' },
  media: { label: 'Media & Influencers', icon: '📱', description: 'Social media personalities, artists, and creators.' },
  trades: { label: 'Construction & Project Leads', icon: '🏗️', description: 'Contractors and site managers.' },
  sales: { label: 'Sales & Team Leaders', icon: '💼', description: 'High-performance culture and lead generation.' },
  hospitality: { label: 'Nightlife & Hospitality', icon: '🥂', description: 'Bar/restaurant owners, hosts, and operators.' },
  'event-access': { label: 'Event Access', icon: '🎟️', description: 'Ticket tiers, QR codes, and guest list management.' },
  opportunities: { label: 'Opportunities / Hires', icon: '🤝', description: 'Job postings and partnership requests.' },
  rules: { label: 'Support & Rules', icon: '🛠️', description: 'Group guidelines and admin support.' },
};

function formatTime(ts: any) {
  if (!ts?.toDate) return '';
  return ts.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function ChatRoom({ roomId }: ChatRoomProps) {
  const { user, profile } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const meta = ROOM_META[roomId] || { label: roomId, icon: '💬', description: '' };
  const isAdmin = profile?.role === 'admin';
  const isAdminOnly = meta.adminOnly && !isAdmin;

  useEffect(() => {
    const unsub = subscribeToMessages(roomId, setMessages);
    return unsub;
  }, [roomId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || isAdminOnly || !user) return;
    setSending(true);
    await sendMessage(roomId, { uid: user.uid, displayName: profile?.displayName, primaryField: profile?.primaryField }, text);
    setText('');
    setSending(false);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); }
  };

  const getInitial = (name: string) => (name || '?')[0].toUpperCase();

  return (
    <div className="chat-container">
      {/* Header */}
      <div className="chat-header glass">
        <div className="chat-header-icon">{meta.icon}</div>
        <div>
          <h3 className="chat-header-title">{meta.label}</h3>
          <p className="chat-header-desc">{meta.description}</p>
        </div>
        <div className="chat-discretion">
          <span className="chat-discretion-badge">🔒 Radical Discretion</span>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="chat-empty">
            <span className="chat-empty-icon">{meta.icon}</span>
            <p>Welcome to #{meta.label}. This channel is restricted to the Fortuna Network.</p>
          </div>
        )}
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isOwn = msg.uid === user?.uid;
            return (
              <Motion.div
                key={msg.id}
                className={`chat-msg-row ${isOwn ? 'chat-msg-own' : ''}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                {!isOwn && (
                  <div className="chat-avatar">{getInitial(msg.displayName)}</div>
                )}
                <div className="chat-bubble-group">
                  {!isOwn && (
                    <div className="chat-meta">
                      <span className="chat-name">{msg.displayName}</span>
                      {msg.primaryField && <span className="chat-field label-gold">{msg.primaryField}</span>}
                    </div>
                  )}
                  <div className={`chat-bubble ${isOwn ? 'chat-bubble-own' : 'chat-bubble-other'}`}>
                    <p className="chat-text">{msg.text}</p>
                    <span className="chat-time">{formatTime(msg.createdAt)}</span>
                  </div>
                </div>
                {isOwn && (
                  <div className="chat-avatar chat-avatar-own">{getInitial(profile?.displayName || 'Y')}</div>
                )}
              </Motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form className="chat-input-area" onSubmit={handleSend}>
        {isAdminOnly ? (
          <div className="chat-locked">
            <span>🔒</span>
            <span>This channel is admin-only. Only administrators can post here.</span>
          </div>
        ) : (
          <div className="relative flex items-center w-full px-4 mb-4">
            <textarea
              className="chat-input input-field"
              placeholder={`Message #${meta.label}…`}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKey}
              rows={1}
              disabled={sending}
            />
            <button 
              type="submit" 
              className="absolute right-6 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#c8a85f] text-black flex items-center justify-center hover:scale-105 transition-transform" 
              disabled={sending || !text.trim()}
            >
              →
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

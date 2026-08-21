"use client";

import { useEffect, useState } from 'react';
import { MessageSquare, Plus, Menu } from 'lucide-react';

export default function Sidebar({ currentChatId, onSelectChat, onNewChat }) {
  const [chats, setChats] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  const fetchChats = async () => {
    try {
      const response = await fetch('/api/history');
      const data = await response.json();
      if (data && data.chats) {
        setChats(data.chats);
      }
    } catch (error) {
      console.error('Error fetching chats history:', error);
    }
  };

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchChats();
  }, [currentChatId]); // Re-fetch when a new chat might have been created

  return (
    <>
      <button 
        className="mobile-menu-btn" 
        style={{ position: 'absolute', top: '15px', left: '15px', zIndex: 101 }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Menu size={24} />
      </button>
      
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-title">VIT Smart Assistant</div>
        </div>
        
        <button className="new-chat-btn" onClick={() => {
          onNewChat();
          setIsOpen(false);
        }}>
          <Plus size={18} />
          New Chat
        </button>

        
        <div className="chat-history" style={{ marginTop: '10px' }}>
          {chats.length === 0 ? (
            <div style={{ padding: '10px', color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center' }}>
              No chat history
            </div>
          ) : (
            chats.map((chat) => (
              <div 
                key={chat.id} 
                className={`history-item ${chat.id === currentChatId ? 'active' : ''}`}
                onClick={() => {
                  onSelectChat(chat.id);
                  setIsOpen(false);
                }}
              >
                <MessageSquare size={16} />
                {chat.title}
              </div>
            ))
          )}
        </div>

        <div style={{
          marginTop: 'auto',
          paddingTop: '20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          fontSize: '0.8rem',
          color: 'var(--text-secondary)'
        }}>
          <span style={{ opacity: 0.6, fontSize: '0.7rem', letterSpacing: '0.5px' }}>VIT SMART ASSISTANT v2.5.0</span>
          <span style={{ fontWeight: '500' }}>
            Developed by <span style={{
              background: 'linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: '700',
              letterSpacing: '0.3px',
              textShadow: '0 0 12px rgba(167, 139, 250, 0.3)'
            }}>Rithik</span>
          </span>
        </div>
      </div>
    </>
  );
}

"use client";

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import ChatInterface from '@/components/ChatInterface';

export default function Home() {
  const [currentChatId, setCurrentChatId] = useState(null);

  const handleNewChat = () => {
    setCurrentChatId(null);
  };

  const handleSelectChat = (id) => {
    setCurrentChatId(id);
  };

  const handleChatCreated = (id) => {
    setCurrentChatId(id);
  };

  return (
    <div className="app-container">
      <Sidebar 
        currentChatId={currentChatId} 
        onSelectChat={handleSelectChat}
        onNewChat={handleNewChat}
      />
      <ChatInterface 
        chatId={currentChatId} 
        onChatCreated={handleChatCreated}
      />
    </div>
  );
}

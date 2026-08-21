"use client";

import { Send, Bot, User } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function ChatInterface({ chatId, onChatCreated }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const messagesEndRef = useRef(null);
  const skipFetchRef = useRef(false);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchMessages = async (id) => {
    try {
      const response = await fetch(`/api/history?chatId=${id}`);
      const data = await response.json();
      if (data && data.messages) {
        setMessages(data.messages.map(m => ({
          id: m.id,
          role: m.role,
          content: m.content
        })));
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  // Fetch existing messages if chatId changes
  useEffect(() => {
    if (chatId) {
      if (skipFetchRef.current) {
        skipFetchRef.current = false;
        return;
      }
      fetchMessages(chatId);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMessages((prev) => (prev.length > 0 ? [] : prev));
    }
  }, [chatId]);

  const customHandleSubmit = async (e) => {
    if (e && typeof e.preventDefault === 'function') {
      e.preventDefault();
    }
    if (!input?.trim() || isLoading || isSubmittingRef.current) return;

    isSubmittingRef.current = true;
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    // 1. Add user and blank assistant messages locally IMMEDIATELY
    const userMsg = { id: 'user-' + Date.now(), role: 'user', content: currentInput };
    const assistantMsg = { id: 'assistant-' + Date.now(), role: 'assistant', content: '' };
    
    const updatedMessages = [...messages, userMsg];
    setMessages([...updatedMessages, assistantMsg]);

    let activeChatId = chatId;

    try {
      // 2. Create a new chat session asynchronously if there isn't one
      if (!activeChatId) {
        try {
          const response = await fetch('/api/history', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: currentInput.substring(0, 30) + '...' })
          });
          const data = await response.json();
          activeChatId = data.chatId;
          skipFetchRef.current = true;
          onChatCreated(activeChatId);
        } catch (error) {
          console.error('Failed to create chat', error);
          // Set a random client-side chat UUID fallback so chat is still functional
          activeChatId = 'chat-' + Date.now();
        }
      }

      // 3. Request streaming response from LLM
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chatId: activeChatId,
          messages: updatedMessages
        })
      });

      if (!response.ok) {
        throw new Error('Failed to fetch streaming response');
      }

      let reader = null;
      try {
        reader = response.body ? response.body.getReader() : null;
      } catch (streamError) {
        console.warn('Browser does not support stream reader, falling back to full text fetch', streamError);
      }

      let completedAssistantText = '';

      if (reader) {
        const decoder = new TextDecoder();
        let done = false;
        let accumulatedText = '';

        while (!done) {
          const { value, done: readerDone } = await reader.read();
          done = readerDone;
          if (value) {
            const chunk = decoder.decode(value, { stream: !done });
            const lines = chunk.split('\n');
            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed) continue;

              if (trimmed.startsWith('data:')) {
                try {
                  const jsonStr = trimmed.substring(trimmed.indexOf('{'));
                  const parsed = JSON.parse(jsonStr);
                  if (parsed.type === 'text-delta' && parsed.delta) {
                    accumulatedText += parsed.delta;
                    completedAssistantText = accumulatedText;
                    setMessages(prev => {
                      const newMsgs = [...prev];
                      const last = newMsgs[newMsgs.length - 1];
                      if (last && last.role === 'assistant') {
                        last.content = accumulatedText;
                      }
                      return newMsgs;
                    });
                  }
                } catch (parseErr) {
                  // Ignore partial JSON parsing errors
                }
              }
            }
          }
        }
      } else {
        // Safe fallback for alternative/older mobile browsers that don't support Streams
        const fullText = await response.text();
        const lines = fullText.split('\n');
        let accumulatedText = '';
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          if (trimmed.startsWith('data:')) {
            try {
              const jsonStr = trimmed.substring(trimmed.indexOf('{'));
              const parsed = JSON.parse(jsonStr);
              if (parsed.type === 'text-delta' && parsed.delta) {
                accumulatedText += parsed.delta;
              }
            } catch (e) {}
          }
        }
        completedAssistantText = accumulatedText;
        setMessages(prev => {
          const newMsgs = [...prev];
          const last = newMsgs[newMsgs.length - 1];
          if (last && last.role === 'assistant') {
            last.content = accumulatedText || 'Sorry, I couldn\'t retrieve an answer.';
          }
          return newMsgs;
        });
      }

      // 4. Save the completed assistant response to the database in the background
      if (completedAssistantText && !activeChatId.startsWith('chat-')) {
        fetch('/api/history', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chatId: activeChatId,
            message: { role: 'assistant', content: completedAssistantText }
          })
        }).catch(saveErr => console.warn('Failed to save assistant response:', saveErr));
      }

    } catch (sendError) {
      console.error('Error during sendMessage execution:', sendError);
      setMessages(prev => {
        const newMsgs = [...prev];
        const last = newMsgs[newMsgs.length - 1];
        if (last && last.role === 'assistant' && !last.content) {
          last.content = 'Sorry, I encountered an error connecting to the service. Please try again.';
        }
        return newMsgs;
      });
    } finally {
      setIsLoading(false);
      isSubmittingRef.current = false;
    }
  };

  return (
    <div className="main-chat">
      <div className="chat-header">
        <div className="chat-title-container">
          {chatId ? 'Conversation' : 'New Chat'}
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="empty-state">
            <Bot size={48} className="empty-state-icon" />
            <h2>How can I help you today?</h2>
            <p>Ask me anything about VIT Vellore. I can provide details on fee structures, faculty, academic calendars, hostels, and campus locations.</p>
          </div>
        ) : (
          messages.map(m => (
            <div key={m.id} className={`message-wrapper ${m.role}`}>
              <div className={`message ${m.role}`}>
                <div className="message-header">
                  {m.role === 'user' ? (
                    <><User size={16} /> You</>
                  ) : (
                    <><Bot size={16} /> VIT Assistant</>
                  )}
                </div>
                {m.content || (m.parts && m.parts.map(p => p.type === 'text' ? p.text : '').join(''))}
              </div>
            </div>
          ))
        )}

        {isLoading && (
          <div className="message-wrapper assistant">
            <div className="message assistant">
              <div className="message-header"><Bot size={16} /> VIT Assistant</div>
              <div className="loading-dots">
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-area">
        <form onSubmit={customHandleSubmit} className="input-container">
          <textarea
            className="chat-input"
            value={input}
            onChange={handleInputChange}
            placeholder="Ask about VIT..."
            rows={1}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                customHandleSubmit(e);
              }
            }}
          />
          <button
            type="submit"
            className="send-btn"
            disabled={isLoading || !input?.trim()}
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}

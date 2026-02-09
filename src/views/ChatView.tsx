import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Message, User as UserType } from '../types';

interface ChatViewProps {
  currentUser: UserType;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 'm1',
    senderId: 'system',
    senderName: 'DLO Bot',
    senderAvatar: 'https://i.pravatar.cc/150?u=bot',
    text: 'Welcome to the DONT.LIKESYOU.ORG community chat! Connect with other writers and admins.',
    timestamp: new Date(Date.now() - 1000000).toISOString()
  },
  {
    id: 'm2',
    senderId: 'u2',
    senderName: 'Sarah Jenkins',
    senderAvatar: 'https://i.pravatar.cc/150?u=sarah',
    text: 'Hey everyone! Just published a new article on UI design. Would love some feedback!',
    timestamp: new Date(Date.now() - 500000).toISOString()
  }
];

export const ChatView: React.FC<ChatViewProps> = ({ currentUser }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedMessages = localStorage.getItem('dlo_chat_messages');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      setMessages(INITIAL_MESSAGES);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('dlo_chat_messages', JSON.stringify(messages));
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      text: inputText,
      timestamp: new Date().toISOString()
    };

    setMessages([...messages, newMessage]);
    setInputText('');

    // Simulate bot response
    if (inputText.toLowerCase().includes('hello') || inputText.toLowerCase().includes('hi')) {
      setTimeout(() => {
        const botReply: Message = {
          id: Math.random().toString(36).substr(2, 9),
          senderId: 'system',
          senderName: 'DLO Bot',
          senderAvatar: 'https://i.pravatar.cc/150?u=bot',
          text: `Hi ${currentUser.name}! Welcome to DONT.LIKESYOU.ORG. How can I help you today?`,
          timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, botReply]);
      }, 1000);
    }
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100-200px)] min-h-[600px] flex flex-col bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
      {/* Chat Header */}
      <div className="bg-emerald-600 p-6 text-white flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            <img src="https://i.pravatar.cc/150?u=sarah" className="h-10 w-10 rounded-full border-2 border-emerald-600" alt="" />
            <img src="https://i.pravatar.cc/150?u=marcus" className="h-10 w-10 rounded-full border-2 border-emerald-600" alt="" />
            <div className="h-10 w-10 rounded-full bg-emerald-500 border-2 border-emerald-600 flex items-center justify-center text-xs font-bold">+12</div>
          </div>
          <div>
            <h2 className="text-xl font-bold">Community Chat</h2>
            <p className="text-xs text-emerald-100 opacity-80 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse"></span>
              14 members online
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
           <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <Bot className="h-5 w-5" />
           </button>
           <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <Clock className="h-5 w-5" />
           </button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isMe = msg.senderId === currentUser.id;
            const isSystem = msg.senderId === 'system';

            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex max-w-[80%] ${isMe ? 'flex-row-reverse' : 'flex-row'} items-end gap-3`}>
                  {!isMe && (
                    <img src={msg.senderAvatar} className="h-8 w-8 rounded-full flex-shrink-0" alt="" />
                  )}
                  <div className={`space-y-1 ${isMe ? 'items-end' : 'items-start'}`}>
                    {!isMe && !isSystem && (
                      <span className="text-[11px] font-bold text-gray-500 ml-1">{msg.senderName}</span>
                    )}
                    <div className={`px-4 py-3 rounded-2xl text-sm shadow-sm ${
                      isMe 
                        ? 'bg-emerald-600 text-white rounded-br-none' 
                        : isSystem
                          ? 'bg-gray-800 text-white rounded-bl-none'
                          : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-gray-400 block px-1">
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white border-t border-gray-100">
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your message here..."
            className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
          />
          <button 
            type="submit"
            disabled={!inputText.trim()}
            className="bg-emerald-600 text-white p-3.5 rounded-2xl shadow-lg shadow-emerald-200 hover:bg-emerald-500 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:translate-y-0"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
        <div className="mt-3 flex items-center justify-between text-[10px] text-gray-400 font-medium">
          <div className="flex gap-4">
            <button className="hover:text-emerald-600">Attachment</button>
            <button className="hover:text-emerald-600">Emoji</button>
            <button className="hover:text-emerald-600">Markdown</button>
          </div>
          <p>Logged in as {currentUser.name}</p>
        </div>
      </div>
    </div>
  );
};

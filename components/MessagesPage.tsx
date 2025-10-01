
import React, { useState, useMemo } from 'react';
import type { FactoryChat } from '../types';
import { Building2, MessageSquare, Send, Pin, Languages, ArrowLeft } from 'lucide-react';

interface MessagesPageProps {
  factoryChats: FactoryChat[];
  selectedFactory: string | null;
  setSelectedFactory: (id: string | null) => void;
  factoryMessageInput: string;
  setFactoryMessageInput: (value: string) => void;
  sendFactoryMessage: () => void;
  markChatAsRead: (id: string) => void;
  togglePinChat: (id: string) => void;
  translateMessage: (chatId: string, messageId: string) => void;
}

const MessagesPage: React.FC<MessagesPageProps> = ({
  factoryChats,
  selectedFactory,
  setSelectedFactory,
  factoryMessageInput,
  setFactoryMessageInput,
  sendFactoryMessage,
  markChatAsRead,
  togglePinChat,
  translateMessage,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'pinned'>('all');
  const selectedChat = factoryChats.find(chat => chat.id === selectedFactory);

  const filteredChats = useMemo(() => {
    const sorted = [...factoryChats].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
    switch (activeTab) {
      case 'unread':
        return sorted.filter(chat => chat.unreadCount > 0);
      case 'pinned':
        return sorted.filter(chat => chat.pinned);
      case 'all':
      default:
        return sorted;
    }
  }, [factoryChats, activeTab]);

  const tabs = [
    { id: 'all', label: 'すべて' },
    { id: 'unread', label: '未読' },
    { id: 'pinned', label: 'ピン留め' },
  ];
    
  return (
    <div className="flex h-screen bg-black overflow-hidden">
      <div 
        className={`w-full md:w-96 border-r border-zinc-800 flex flex-col ${
          selectedFactory ? 'hidden md:flex' : 'flex'
        }`}
        style={{ background: '#0a0a0a' }}
      >
        <div 
          className="px-6 py-4 border-b border-zinc-800 sticky top-0 z-10"
          style={{
            background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)'
          }}
        >
          <h2 className="text-2xl font-bold bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent">
            メッセージ
          </h2>
          <p className="text-sm text-zinc-400 mt-1">工場とのやり取り</p>
        </div>
        
        <div className="p-2 border-b border-zinc-800">
          <div className="flex bg-zinc-900 rounded-lg p-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 px-3 py-2 text-sm font-bold rounded-md transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-blue-600/50 text-white shadow-md'
                    : 'text-zinc-400 hover:bg-zinc-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {filteredChats.map(chat => (
            <button
              key={chat.id}
              onClick={() => {
                setSelectedFactory(chat.id);
                markChatAsRead(chat.id);
              }}
              className={`w-full p-4 border-b border-zinc-800 transition-all duration-200 text-left ${
                selectedFactory === chat.id
                  ? 'bg-zinc-800/50'
                  : 'hover:bg-zinc-900/50'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0 flex items-center gap-2">
                  {chat.pinned && <Pin size={14} className="text-yellow-400 flex-shrink-0" />}
                  <h3 className="font-bold text-zinc-200 truncate">{chat.factoryName}</h3>
                </div>
                <div className="flex flex-col items-end gap-1 ml-2">
                  <span className="text-xs text-zinc-500 whitespace-nowrap">{chat.lastMessageTime}</span>
                  {chat.unreadCount > 0 && (
                    <div 
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                      style={{
                        background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                        boxShadow: '0 2px 8px rgba(74, 144, 226, 0.4)'
                      }}
                    >
                      {chat.unreadCount}
                    </div>
                  )}
                </div>
              </div>
              <p className="text-sm text-zinc-400 truncate">{chat.lastMessage}</p>
            </button>
          ))}
        </div>
      </div>

      {selectedChat ? (
        <div className="flex-1 flex flex-col" style={{ background: '#0a0a0a' }}>
          <div 
            className="px-6 py-4 border-b border-zinc-800 flex items-center gap-3"
            style={{
              background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)'
            }}
          >
            <button
              onClick={() => setSelectedFactory(null)}
              className="md:hidden text-zinc-400 hover:text-zinc-200 transition-colors p-2 -ml-2"
            >
              <ArrowLeft size={20} />
            </button>
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                border: '2px solid #3a3a3a'
              }}
            >
              <Building2 size={24} className="text-zinc-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-zinc-200">{selectedChat.factoryName}</h3>
              <p className="text-xs text-zinc-500">{selectedChat.projectName}</p>
            </div>
            <button onClick={() => togglePinChat(selectedChat.id)} className="p-2 rounded-full hover:bg-zinc-800 transition-colors">
              <Pin size={20} className={selectedChat.pinned ? 'text-yellow-400 fill-yellow-400' : 'text-zinc-400'} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {selectedChat.messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[75%] ${message.sender === 'factory' ? 'flex gap-3 items-start' : ''}`}>
                  {message.sender === 'factory' && (
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                      style={{
                        background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                        border: '2px solid #3a3a3a'
                      }}
                    >
                      <Building2 size={16} className="text-zinc-400" />
                    </div>
                  )}
                  <div>
                    <div
                      className={`relative group px-4 py-3 rounded-2xl ${
                        message.sender === 'user'
                          ? 'text-zinc-100'
                          : 'text-zinc-200 border-2 border-zinc-800'
                      }`}
                      style={message.sender === 'user' ? {
                        background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                        boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)'
                      } : {
                        background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
                      }}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      {message.sender === 'factory' && (
                        <button 
                          onClick={() => translateMessage(selectedChat.id, message.id)}
                          className="absolute -bottom-2 -right-2 p-1.5 rounded-full bg-zinc-700 border-2 border-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Languages size={14} className="text-zinc-300"/>
                        </button>
                      )}
                    </div>
                     {message.translatedContent && (
                        <div className="mt-2 p-3 rounded-xl border-2 border-blue-900/50" style={{background: 'rgba(74, 144, 226, 0.1)'}}>
                           <p className="text-sm text-blue-300 italic whitespace-pre-wrap">{message.translatedContent}</p>
                        </div>
                    )}
                    <p className={`text-xs text-zinc-500 mt-1 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                      {message.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div 
            className="p-4 border-t border-zinc-800"
            style={{
              background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)'
            }}
          >
            <div className="flex gap-3">
              <input
                type="text"
                value={factoryMessageInput}
                onChange={(e) => setFactoryMessageInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendFactoryMessage()}
                placeholder="メッセージを入力..."
                className="flex-1 px-4 py-3 rounded-xl transition-all duration-300 bg-zinc-900 border-2 border-zinc-700 text-zinc-200"
              />
              <button
                onClick={sendFactoryMessage}
                className="px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                  color: 'white',
                  boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
                }}
              >
                <Send size={20} />
                <span className='hidden md:inline'>送信</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center" style={{ background: '#0a0a0a' }}>
          <div className="text-center">
            <MessageSquare size={64} className="text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-500">チャットを選択してください</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessagesPage;
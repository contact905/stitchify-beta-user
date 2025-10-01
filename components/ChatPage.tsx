
import React from 'react';
import type { View, ChatMessage } from '../types';
import { FileText, Sparkles, Send } from 'lucide-react';

interface ChatPageProps {
  chatMessages: ChatMessage[];
  currentInput: string;
  setCurrentInput: (value: string) => void;
  sendMessage: () => void;
  saveDraft: () => void;
  setCurrentView: (view: View) => void;
}

const ChatPage: React.FC<ChatPageProps> = ({
  chatMessages,
  currentInput,
  setCurrentInput,
  sendMessage,
  saveDraft,
  setCurrentView,
}) => {
  return (
    <div className="flex flex-col h-screen bg-black">
      <div 
        className="px-6 py-4 flex items-center justify-between border-b-2 border-zinc-800 fixed top-16 left-0 right-0 z-40"
        style={{
          background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.5)'
        }}
      >
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(192, 192, 192, 0.1)'
            }}
          >
            <Sparkles size={24} className="text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-zinc-200">コネクトくん</h2>
            <p className="text-sm text-zinc-400">仕様書作成アシスタント</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={saveDraft}
            className="px-4 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
              color: 'white',
              boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
            }}
          >
            <FileText size={18} />
            保存
          </button>
          <button
            onClick={() => setCurrentView('dashboard')}
            className="px-4 py-2 rounded-lg font-semibold transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
              color: '#e0e0e0',
              border: '2px solid #3a3a3a',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
            }}
          >
            閉じる
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 pt-24 pb-24" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto space-y-4">
          {chatMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-6 py-4 rounded-2xl ${
                  message.type === 'user'
                    ? 'text-zinc-100'
                    : 'text-zinc-200 border-2 border-zinc-800'
                }`}
                style={message.type === 'user' ? {
                  background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(192, 192, 192, 0.1)'
                } : {
                  background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
                }}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div 
        className="fixed bottom-24 left-0 right-0 p-4 border-t-2 border-zinc-800" // Adjusted bottom-24 for nav bar
        style={{
          background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)'
        }}
      >
        <div className="max-w-3xl mx-auto flex gap-3">
          <input
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="メッセージを入力..."
            className="flex-1 px-4 py-3 rounded-xl transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
              border: '2px solid #2a2a2a',
              color: '#e0e0e0',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5), inset 0 2px 0 rgba(192, 192, 192, 0.05)'
            }}
          />
          <button
            onClick={sendMessage}
            className="px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
              color: '#e0e0e0',
              border: '2px solid #3a3a3a',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(192, 192, 192, 0.1)'
            }}
          >
            <Send size={20} />
            送信
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;

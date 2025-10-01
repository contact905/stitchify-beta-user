
import React from 'react';
import type { HelpChatMessage } from '../types';
import { HelpCircle, Send } from 'lucide-react';

interface HelpChatProps {
  setShowHelpChat: (show: boolean) => void;
  helpChatMessages: HelpChatMessage[];
  helpInput: string;
  setHelpInput: (value: string) => void;
  sendHelpMessage: () => void;
}

const HelpChat: React.FC<HelpChatProps> = ({
  setShowHelpChat,
  helpChatMessages,
  helpInput,
  setHelpInput,
  sendHelpMessage,
}) => {
  return (
    <div 
      className="fixed bottom-44 right-6 w-96 rounded-2xl shadow-2xl border-2 border-zinc-800 overflow-hidden z-50"
      style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
        maxHeight: '600px',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <div 
        className="px-6 py-4 border-b-2 border-zinc-800 flex items-center justify-between"
        style={{
          background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)'
        }}
      >
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
              boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
            }}
          >
            <HelpCircle size={24} className="text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-zinc-200">Stitchifyサポート</h3>
            <p className="text-xs text-zinc-400">何でもお尋ねください</p>
          </div>
        </div>
        <button
          onClick={() => setShowHelpChat(false)}
          className="text-zinc-400 hover:text-zinc-200 transition-colors"
        >
          ✕
        </button>
      </div>

      <div 
        className="flex-1 overflow-y-auto p-4 space-y-3"
        style={{ maxHeight: '400px' }}
      >
        {helpChatMessages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                message.type === 'user'
                  ? 'text-zinc-100'
                  : 'text-zinc-200 border-2 border-zinc-800'
              }`}
              style={message.type === 'user' ? {
                background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)'
              } : {
                background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
              }}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
            </div>
          </div>
        ))}
      </div>

      <div 
        className="p-3 border-t-2 border-zinc-800"
        style={{
          background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)'
        }}
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={helpInput}
            onChange={(e) => setHelpInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendHelpMessage()}
            placeholder="質問を入力..."
            className="flex-1 px-4 py-2 rounded-full text-sm transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
              border: '2px solid #3a3a3a',
              color: '#e0e0e0',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
            }}
          />
          <button
            onClick={sendHelpMessage}
            className="px-4 py-2 rounded-full transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
              color: 'white',
              boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
            }}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelpChat;

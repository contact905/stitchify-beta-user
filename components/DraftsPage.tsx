
import React from 'react';
import type { Draft } from '../types';
import { FileText, Sparkles, Clock } from 'lucide-react';

interface DraftsPageProps {
  savedDrafts: Draft[];
  startChat: (category?: string, draftId?: string) => void;
  deleteDraft: (draftId: string) => void;
}

const DraftsPage: React.FC<DraftsPageProps> = ({ savedDrafts, startChat, deleteDraft }) => (
  <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent flex items-center gap-3">
          <FileText size={32} />
          下書き
        </h2>
        <button
          onClick={() => startChat()}
          className="px-4 py-2 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2"
          style={{
            background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
            color: 'white',
            boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
          }}
        >
          <Sparkles size={18} />
          新規作成
        </button>
      </div>

      {savedDrafts.length === 0 ? (
        <div className="text-center py-16">
          <FileText size={64} className="text-zinc-700 mx-auto mb-4" />
          <p className="text-zinc-500 text-lg mb-4">保存された下書きはありません</p>
          <button
            onClick={() => startChat()}
            className="px-6 py-3 rounded-xl font-bold transition-all duration-300 inline-flex items-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
              color: 'white',
              boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
            }}
          >
            <Sparkles size={20} />
            仕様書を作成する
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedDrafts.map((draft) => (
            <div
              key={draft.id}
              className="rounded-2xl p-5 border-2 border-zinc-800 hover:border-blue-500/50 transition-all duration-300 group"
              style={{
                background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)'
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div 
                  className="px-3 py-1 rounded-full text-xs font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                    color: 'white'
                  }}
                >
                  {draft.category}
                </div>
                <button
                  onClick={() => deleteDraft(draft.id)}
                  className="text-zinc-500 hover:text-red-400 transition-colors"
                >
                  ✕
                </button>
              </div>

              <h3 className="text-lg font-bold text-zinc-200 mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                {draft.title}
              </h3>

              <div className="flex items-center gap-2 mb-4 text-xs text-zinc-500">
                <Clock size={14} />
                <span>最終編集: {draft.lastEdited}</span>
              </div>

              <div className="mb-4 p-3 rounded-xl" style={{ background: 'rgba(26, 26, 26, 0.5)' }}>
                <p className="text-xs text-zinc-400 line-clamp-2">
                  {draft.messages[draft.messages.length - 1]?.content || ''}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => startChat('', draft.id)}
                  className="flex-1 px-4 py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2"
                  style={{
                    background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
                  }}
                >
                  <Sparkles size={16} />
                  続きを編集
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

export default DraftsPage;

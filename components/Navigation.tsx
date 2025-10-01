
import React from 'react';
import type { View, Notification, FactoryChat, Draft, Language } from '../types';
import { Home, User, TrendingUp, Search, MessageSquare, FileText, CheckCircle, Bell } from 'lucide-react';

interface NavigationProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  profileImage: string | null;
  notifications: Notification[];
  factoryChats: FactoryChat[];
  savedDrafts: Draft[];
  currentLanguage: string;
  setCurrentLanguage: (lang: string) => void;
  showLanguageMenu: boolean;
  setShowLanguageMenu: (show: boolean) => void;
  languages: Language[];
}

const Navigation: React.FC<NavigationProps> = ({
  currentView,
  setCurrentView,
  profileImage,
  notifications,
  factoryChats,
  savedDrafts,
  currentLanguage,
  setCurrentLanguage,
  showLanguageMenu,
  setShowLanguageMenu,
  languages
}) => {
  return (
    <>
      <div className="bg-gradient-to-b from-black to-zinc-900 border-b border-zinc-800 px-6 py-3 shadow-2xl fixed top-0 left-0 right-0 z-50"
           style={{
             boxShadow: '0 4px 24px rgba(74, 144, 226, 0.15), inset 0 -1px 0 rgba(192, 192, 192, 0.1)'
           }}>
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className="text-2xl font-bold bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-100 bg-clip-text text-transparent hover:from-blue-300 hover:via-zinc-200 hover:to-blue-300 transition-all duration-500"
          >
            Stitchify
          </button>
          
          <div className="flex items-center gap-5">
            <div className="relative">
              <button
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-zinc-800/50"
              >
                <span className="text-sm font-bold text-zinc-300">
                  {languages.find(l => l.code === currentLanguage)?.shortCode}
                </span>
                <svg 
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${showLanguageMenu ? 'rotate-180' : ''}`}
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showLanguageMenu && (
                <div 
                  className="absolute top-full right-0 mt-2 w-40 rounded-xl overflow-hidden border-2 border-zinc-800 z-50"
                  style={{
                    background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.8)'
                  }}
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setCurrentLanguage(lang.code);
                        setShowLanguageMenu(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 transition-all duration-200 ${
                        currentLanguage === lang.code 
                          ? 'bg-blue-500/20 text-blue-400' 
                          : 'text-zinc-300 hover:bg-zinc-800/50'
                      }`}
                    >
                      <span className="text-sm font-bold">{lang.shortCode}</span>
                      <span className="text-sm">{lang.label}</span>
                      {currentLanguage === lang.code && (
                        <CheckCircle size={16} className="ml-auto" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setCurrentView('notifications')}
              className="relative group"
            >
              <Bell 
                size={24} 
                className={`transition-all duration-300 ${
                  currentView === 'notifications' 
                    ? 'text-blue-400' 
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                strokeWidth={2.5}
              />
              {notifications.filter(n => !n.isRead).length > 0 && (
                <div 
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                  style={{
                    background: 'linear-gradient(135deg, #FF4444 0%, #CC0000 100%)',
                    boxShadow: '0 2px 8px rgba(255, 68, 68, 0.6)'
                  }}
                >
                  {notifications.filter(n => !n.isRead).length}
                </div>
              )}
            </button>

            <button
              onClick={() => setCurrentView('profile')}
              className="relative group"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center overflow-hidden border-2 border-zinc-700 hover:border-blue-500/50 transition-all duration-300"
                   style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(192, 192, 192, 0.1)' }}>
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User size={20} className="text-zinc-300" />
                )}
              </div>
            </button>
          </div>
        </div>
      </div>

      <div 
        className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-black to-zinc-900 border-t border-zinc-800 px-4 py-2 shadow-2xl z-50"
        style={{
          boxShadow: '0 -4px 24px rgba(74, 144, 226, 0.15), inset 0 1px 0 rgba(192, 192, 192, 0.1)'
        }}
      >
        <div className="flex justify-around items-center max-w-7xl mx-auto">
          {[
            { view: 'dashboard', icon: Home, label: 'ホーム' },
            { view: 'drafts', icon: FileText, label: '下書き' },
            { view: 'messages', icon: MessageSquare, label: 'メッセージ' },
            { view: 'progress', icon: TrendingUp, label: '進捗管理' },
            { view: 'search', icon: Search, label: '検索' }
          ].map(({ view, icon: Icon, label }) => {
            const unreadMessages = view === 'messages' ? factoryChats.reduce((sum, chat) => sum + chat.unreadCount, 0) : 0;
            const draftCount = view === 'drafts' ? savedDrafts.length : 0;
            return (
              <button
                key={view}
                onClick={() => setCurrentView(view as View)}
                className={`relative flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-300 ${
                  currentView === view 
                    ? 'bg-gradient-to-br from-zinc-700 to-zinc-800 text-zinc-100 shadow-lg shadow-blue-500/20' 
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
                style={currentView === view ? {
                  boxShadow: '0 0 20px rgba(74, 144, 226, 0.3), inset 0 1px 0 rgba(192, 192, 192, 0.1)'
                } : {}}
              >
                <Icon size={22} strokeWidth={currentView === view ? 2.5 : 2} />
                <span className="text-xs font-semibold">{label}</span>
                {unreadMessages > 0 && (
                  <div 
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                    style={{
                      background: 'linear-gradient(135deg, #FF4444 0%, #CC0000 100%)',
                      boxShadow: '0 2px 8px rgba(255, 68, 68, 0.6)'
                    }}
                  >
                    {unreadMessages}
                  </div>
                )}
                {draftCount > 0 && view === 'drafts' && (
                  <div 
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                    style={{
                      background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                      boxShadow: '0 2px 8px rgba(74, 144, 226, 0.6)'
                    }}
                  >
                    {draftCount}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Navigation;

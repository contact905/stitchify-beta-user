
import React, { useState } from 'react';
import type { View, Notification, FactoryChat, Project, PastProduct, Factory, Campaign, Draft, ChatMessage, HelpChatMessage, Language } from './types';
import { 
  LANGUAGES, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_FACTORY_CHATS, 
  ACTIVE_PROJECTS, 
  PAST_PRODUCTS, 
  MOCK_FACTORIES, 
  CAMPAIGNS, 
  INITIAL_DRAFTS, 
  INITIAL_HELP_MESSAGES 
} from './constants';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import NotificationsPage from './components/NotificationsPage';
import MessagesPage from './components/MessagesPage';
import ChatPage from './components/ChatPage';
import ProgressPage from './components/ProgressPage';
import SearchPage from './components/SearchPage';
import DraftsPage from './components/DraftsPage';
import ProfilePage from './components/ProfilePage';
import HelpChat from './components/HelpChat';
import { HelpCircle } from 'lucide-react';


const App = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [quickSearchValue, setQuickSearchValue] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  
  const [showHelpChat, setShowHelpChat] = useState(false);
  const [helpChatMessages, setHelpChatMessages] = useState<HelpChatMessage[]>(INITIAL_HELP_MESSAGES);
  const [helpInput, setHelpInput] = useState('');
  
  const [selectedFactory, setSelectedFactory] = useState<string | null>(null);
  const [factoryMessageInput, setFactoryMessageInput] = useState('');
  const [selectedProgressProject, setSelectedProgressProject] = useState('p1');
  const [savedDrafts, setSavedDrafts] = useState<Draft[]>(INITIAL_DRAFTS);
  const [currentDraftId, setCurrentDraftId] = useState<string | null>(null);

  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [factoryChats, setFactoryChats] = useState<FactoryChat[]>(INITIAL_FACTORY_CHATS);
  
  const [currentLanguage, setCurrentLanguage] = useState('ja');
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  const startChat = (category = '', draftId: string | null = null) => {
    setCurrentView('chat');
    
    if (draftId) {
      const draft = savedDrafts.find(d => d.id === draftId);
      if (draft) {
        setChatMessages(draft.messages);
        setCurrentDraftId(draftId);
      }
    } else {
      const initialMessage = category 
        ? `「${category}」についての仕様書を作成しますね！`
        : 'こんにちは！コネクトくんです。';
      
      setChatMessages([
        { id: Date.now(), type: 'bot', content: initialMessage }
      ]);
      setCurrentDraftId(null);
    }
  };

  const saveDraft = () => {
    if (chatMessages.length === 0) return;
    
    const title = chatMessages.length > 1 
      ? chatMessages[1].content.slice(0, 30) + (chatMessages[1].content.length > 30 ? '...' : '')
      : '新規プロジェクト';
    
    const category = chatMessages[0].content.includes('Tシャツ') ? 'Tシャツ' 
      : chatMessages[0].content.includes('パーカー') ? 'パーカー'
      : chatMessages[0].content.includes('パンツ') ? 'パンツ'
      : 'その他';
    
    if (currentDraftId) {
      setSavedDrafts(prev => prev.map(draft => 
        draft.id === currentDraftId 
          ? { ...draft, messages: chatMessages, lastEdited: new Date().toISOString().split('T')[0], title }
          : draft
      ));
      alert('下書きを更新しました！');
    } else {
      const newDraft = {
        id: `draft${Date.now()}`,
        title,
        category,
        lastEdited: new Date().toISOString().split('T')[0],
        messages: chatMessages,
        completed: false
      };
      setSavedDrafts(prev => [newDraft, ...prev]);
      setCurrentDraftId(newDraft.id);
      alert('下書きを保存しました！');
    }
  };

  const deleteDraft = (draftId: string) => {
    if (window.confirm('この下書きを削除してもよろしいですか？')) {
      setSavedDrafts(prev => prev.filter(d => d.id !== draftId));
    }
  };

  const handleQuickSearch = () => {
    if (quickSearchValue.trim()) {
      startChat(quickSearchValue);
      setQuickSearchValue('');
    }
  };

  const sendFactoryMessage = () => {
    if (!factoryMessageInput.trim() || !selectedFactory) return;
    
    const newMessage = {
      id: `m${Date.now()}`,
      sender: 'user' as const,
      senderName: 'あなた',
      content: factoryMessageInput,
      time: '今',
      isRead: true
    };
    
    setFactoryChats(prev => prev.map(chat => {
      if (chat.id === selectedFactory) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          lastMessage: factoryMessageInput,
          lastMessageTime: '今'
        };
      }
      return chat;
    }));
    
    setFactoryMessageInput('');
    
    setTimeout(() => {
      const autoReply = {
        id: `m${Date.now() + 1}`,
        sender: 'factory' as const,
        senderName: factoryChats.find(c => c.id === selectedFactory)?.factoryName || '',
        content: 'メッセージを確認いたしました。担当者より改めてご連絡させていただきます。',
        time: '今',
        isRead: false
      };
      
      setFactoryChats(prev => prev.map(chat => {
        if (chat.id === selectedFactory) {
          return {
            ...chat,
            messages: [...chat.messages, autoReply],
            lastMessage: autoReply.content,
            lastMessageTime: '今',
            unreadCount: 0
          };
        }
        return chat;
      }));
    }, 2000);
  };

  const markChatAsRead = (chatId: string) => {
    setFactoryChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          unreadCount: 0,
          messages: chat.messages.map(msg => ({ ...msg, isRead: true }))
        };
      }
      return chat;
    }));
  };

  const togglePinChat = (chatId: string) => {
    setFactoryChats(prev => prev.map(chat => 
      chat.id === chatId ? { ...chat, pinned: !chat.pinned } : chat
    ));
  };

  const translateMessage = (chatId: string, messageId: string) => {
    setFactoryChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: chat.messages.map(msg => {
            if (msg.id === messageId) {
              return {
                ...msg,
                translatedContent: msg.translatedContent 
                  ? undefined 
                  : `${msg.content} (Translated)`
              };
            }
            return msg;
          })
        };
      }
      return chat;
    }));
  };

  const sendChatMessage = () => {
    if (!currentInput.trim()) return;
    setChatMessages(prev => [...prev, { id: Date.now(), type: 'user', content: currentInput }]);
    setTimeout(() => {
      setChatMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', content: 'ご回答ありがとうございます。' }]);
    }, 1000);
    setCurrentInput('');
  };

  const sendHelpMessage = () => {
    if (!helpInput.trim()) return;
    
    const userMessage = helpInput.trim().toLowerCase();
    setHelpChatMessages(prev => [...prev, { id: Date.now(), type: 'user', content: helpInput }]);
    
    setTimeout(() => {
      let botResponse = '';
      if (userMessage.includes('使い方') || userMessage.includes('始め方')) {
        botResponse = '📝 Stitchifyの使い方\n\n1. トップページから作りたいアイテムのカテゴリーを選択\n2. AIアシスタント「コネクトくん」が仕様書作成をサポート\n3. 仕様書完成後、最適な工場を自動マッチング\n4. 進捗管理画面で製作状況をリアルタイム確認\n\n何か具体的にお困りのことはありますか？';
      } else if (userMessage.includes('進捗') || userMessage.includes('プロジェクト')) {
        botResponse = '📊 進捗管理について\n\n進行中のプロジェクトは、ダッシュボードと「進捗管理」タブで確認できます。\n\n・現在の製作段階\n・納期情報\n・工場からの新着メッセージ\n\nなどをリアルタイムで把握できます。詳細を見るボタンから、より詳しい情報も確認できますよ！';
      } else if (userMessage.includes('工場') || userMessage.includes('マッチング')) {
        botResponse = '🏭 工場マッチングについて\n\n仕様書を完成させると、以下の条件で最適な工場を自動推薦します：\n\n・アイテム種別\n・ロット数\n・加工方法\n・納期\n\nまた、検索機能から条件を指定して工場を探すこともできます。';
      } else if (userMessage.includes('料金') || userMessage.includes('費用') || userMessage.includes('価格')) {
        botResponse = '💰 料金について\n\nStitchifyの基本機能は無料でご利用いただけます。製作費用は選択した工場や仕様によって異なります。\n\n見積もりは各工場から直接提示されますので、比較検討してお選びください。';
      } else {
        botResponse = 'ご質問ありがとうございます！\n\n以下のトピックについてお答えできます：\n\n📝 使い方・始め方\n📊 進捗管理\n🏭 工場マッチング\n💰 料金・費用\n💬 AIアシスタント\n\n具体的にどのようなことが知りたいですか？';
      }
      
      setHelpChatMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        type: 'bot', 
        content: botResponse 
      }]);
    }, 800);
    
    setHelpInput('');
  };

  const renderView = () => {
    switch(currentView) {
      case 'dashboard':
        return <Dashboard 
          quickSearchValue={quickSearchValue}
          setQuickSearchValue={setQuickSearchValue}
          handleQuickSearch={handleQuickSearch}
          handleCategoryClick={(cat) => startChat(cat)}
          activeProjects={ACTIVE_PROJECTS}
          pastProducts={PAST_PRODUCTS}
          campaigns={CAMPAIGNS}
          setCurrentView={setCurrentView}
          setSelectedProgressProject={setSelectedProgressProject}
          setShowHelpChat={setShowHelpChat}
        />;
      case 'notifications':
        return <NotificationsPage 
          notifications={notifications}
          setNotifications={setNotifications}
        />;
      case 'messages':
        return <MessagesPage
          factoryChats={factoryChats}
          selectedFactory={selectedFactory}
          setSelectedFactory={setSelectedFactory}
          factoryMessageInput={factoryMessageInput}
          setFactoryMessageInput={setFactoryMessageInput}
          sendFactoryMessage={sendFactoryMessage}
          markChatAsRead={markChatAsRead}
          togglePinChat={togglePinChat}
          translateMessage={translateMessage}
        />;
      case 'chat':
        return <ChatPage 
          chatMessages={chatMessages}
          currentInput={currentInput}
          setCurrentInput={setCurrentInput}
          sendMessage={sendChatMessage}
          saveDraft={saveDraft}
          setCurrentView={setCurrentView}
        />;
      case 'progress':
        return <ProgressPage
          activeProjects={ACTIVE_PROJECTS}
          selectedProgressProject={selectedProgressProject}
          setSelectedProgressProject={setSelectedProgressProject}
          setCurrentView={setCurrentView}
          setSelectedFactory={setSelectedFactory}
          factoryChats={factoryChats}
        />;
      case 'search':
        return <SearchPage
          mockFactories={MOCK_FACTORIES}
          campaigns={CAMPAIGNS}
        />;
      case 'drafts':
        return <DraftsPage
          savedDrafts={savedDrafts}
          startChat={startChat}
          deleteDraft={deleteDraft}
        />;
      case 'profile':
        return <ProfilePage
          profileImage={profileImage}
          activeProjectsCount={ACTIVE_PROJECTS.length}
          savedDraftsCount={savedDrafts.length}
        />;
      default:
        return <Dashboard 
          quickSearchValue={quickSearchValue}
          setQuickSearchValue={setQuickSearchValue}
          handleQuickSearch={handleQuickSearch}
          handleCategoryClick={(cat) => startChat(cat)}
          activeProjects={ACTIVE_PROJECTS}
          pastProducts={PAST_PRODUCTS}
          campaigns={CAMPAIGNS}
          setCurrentView={setCurrentView}
          setSelectedProgressProject={setSelectedProgressProject}
          setShowHelpChat={setShowHelpChat}
        />;
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <Navigation 
        currentView={currentView}
        setCurrentView={setCurrentView}
        profileImage={profileImage}
        notifications={notifications}
        factoryChats={factoryChats}
        savedDrafts={savedDrafts}
        currentLanguage={currentLanguage}
        setCurrentLanguage={setCurrentLanguage}
        showLanguageMenu={showLanguageMenu}
        setShowLanguageMenu={setShowLanguageMenu}
        languages={LANGUAGES}
      />
      
      <main className="pt-16 pb-24"> {/* Adjust padding for fixed navs */}
        {renderView()}
      </main>

      {currentView === 'dashboard' && (
        <>
          <button
            onClick={() => setShowHelpChat(!showHelpChat)}
            className="fixed bottom-24 right-6 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 z-50"
            style={{
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
              boxShadow: '0 8px 32px rgba(74, 144, 226, 0.6)'
            }}
          >
            <HelpCircle size={32} className="text-white" />
          </button>

          {showHelpChat && (
            <HelpChat
              setShowHelpChat={setShowHelpChat}
              helpChatMessages={helpChatMessages}
              helpInput={helpInput}
              setHelpInput={setHelpInput}
              sendHelpMessage={sendHelpMessage}
            />
          )}
        </>
      )}
    </div>
  );
};

export default App;


import React from 'react';
import type { Notification } from '../types';
import { Bell } from 'lucide-react';

interface NotificationsPageProps {
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
}

const NotificationsPage: React.FC<NotificationsPageProps> = ({ notifications, setNotifications }) => {
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markNotificationAsRead = (notifId: string) => {
    setNotifications(prev => prev.map(notif => 
      notif.id === notifId ? { ...notif, isRead: true } : notif
    ));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, isRead: true })));
  };

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="p-4 md:p-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent flex items-center gap-3">
              <Bell size={32} />
              通知
            </h2>
            {unreadCount > 0 && (
              <p className="text-sm text-zinc-400 mt-2">
                {unreadCount}件の未読通知があります
              </p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllNotificationsAsRead}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                border: '2px solid #3a3a3a',
                color: '#e0e0e0'
              }}
            >
              すべて既読にする
            </button>
          )}
        </div>

        <div className="space-y-3">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markNotificationAsRead(notif.id)}
              className={`rounded-2xl p-4 md:p-5 transition-all duration-300 cursor-pointer border-2 ${
                !notif.isRead 
                  ? 'border-blue-500/50 hover:border-blue-500' 
                  : 'border-zinc-800 hover:border-zinc-700'
              }`}
              style={{
                background: !notif.isRead
                  ? 'linear-gradient(135deg, rgba(74, 144, 226, 0.1) 0%, rgba(53, 122, 189, 0.05) 100%)'
                  : 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                boxShadow: !notif.isRead
                  ? '0 4px 16px rgba(74, 144, 226, 0.2)'
                  : '0 4px 12px rgba(0, 0, 0, 0.5)'
              }}
            >
              <div className="flex gap-4">
                <div 
                  className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                  style={{
                    background: !notif.isRead
                      ? 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)'
                      : 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                    border: '2px solid',
                    borderColor: !notif.isRead ? '#4A90E2' : '#3a3a3a',
                    boxShadow: !notif.isRead ? '0 4px 12px rgba(74, 144, 226, 0.4)' : 'none'
                  }}
                >
                  {notif.emoji}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className={`font-bold text-base md:text-lg ${
                      !notif.isRead ? 'text-zinc-100' : 'text-zinc-300'
                    }`}>
                      {notif.title}
                    </h3>
                    <span className="text-xs text-zinc-500 whitespace-nowrap">
                      {notif.timestamp}
                    </span>
                  </div>
                  <p className={`text-sm ${
                    !notif.isRead ? 'text-zinc-300' : 'text-zinc-500'
                  }`}>
                    {notif.content}
                  </p>
                  
                  {!notif.isRead && (
                    <div className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-blue-400">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      未読
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {notifications.length === 0 && (
          <div className="text-center py-16">
            <Bell size={64} className="text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-500 text-lg">通知はありません</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;

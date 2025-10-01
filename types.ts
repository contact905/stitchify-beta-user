
export interface Notification {
  id: string;
  type: string;
  emoji: string;
  title: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface Message {
  id: string;
  sender: 'user' | 'factory' | 'bot';
  senderName: string;
  content: string;
  time: string;
  isRead: boolean;
  translatedContent?: string;
}

export interface FactoryChat {
  id: string;
  factoryId: string;
  factoryName: string;
  projectName: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
  pinned: boolean;
}

export interface Stage {
  name: string;
  completed: boolean;
  current?: boolean;
}

export interface Project {
  id: string;
  title: string;
  factoryName: string;
  currentStage: number;
  stages: Stage[];
  itemType: string;
  lotSize: number;
  expectedDelivery: string;
  notifications: { id: string; unread: boolean }[];
  messages: { id: string; sender: string; content: string; time: string; unread: boolean }[];
}

export interface PastProduct {
  id: string;
  name: string;
  image: string;
  category: string;
  lotSize: number;
  factoryName: string;
  price: string;
}

export interface Factory {
  id: string;
  name: string;
  location: string;
  specialtyItems: string[];
  specialtyProcessing: string[];
  minLot: number;
  maxLot: number;
  rating: number;
  completedProjects: number;
  image: string;
}

export interface Campaign {
  id: string;
  title: string;
  factoryName: string;
  factoryId: string;
  discount: string;
  category: string;
  description: string;
  deadline: string;
  minLot: number;
  image: string;
  badge: string;
}

export interface Draft {
  id: string;
  title: string;
  category: string;
  lastEdited: string;
  messages: { id: number; type: 'bot' | 'user'; content: string }[];
  completed: boolean;
}

export interface ChatMessage {
  id: number;
  type: 'bot' | 'user';
  content: string;
}

export interface HelpChatMessage {
  id: number;
  type: 'bot' | 'user';
  content: string;
}

export type View = 'dashboard' | 'notifications' | 'profile' | 'drafts' | 'messages' | 'chat' | 'progress' | 'search';

export interface Language {
  code: string;
  label: string;
  shortCode: string;
}
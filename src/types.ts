export type Role = 'ADMIN' | 'EDITOR' | 'AUTHOR' | 'READER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  bio?: string;
}

export interface Article {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  authorId?: string;
  date: string;
  image: string;
  avatar: string;
  views?: number;
}

export type MediaType = 'youtube' | 'spotify' | 'soundcloud' | 'twitter' | 'instagram' | 'other';

export interface MediaItem {
  id: string;
  type: MediaType;
  url: string;
  title: string;
  description?: string;
  thumbnail?: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
}

export interface User {
  id: string;
  name: string;
  email?: string;
  rating: number;
  reviewsCount: number;
  avatarUrl: string;
  isVerified: boolean;
  type?: 'DRIVER' | 'PASSENGER';
}

export interface Ride {
  id: string;
  driver: User;
  origin: string;
  destination: string;
  date: string;
  time: string;
  price: number;
  currency: string;
  availableSeats: number;
  duration: string;
  stops: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  isMe: boolean;
}

export interface ChatSession {
  id: string;
  partner: User;
  lastMessage: string;
  unreadCount: number;
  messages: Message[];
}

export type ViewState = 'HOME' | 'SEARCH' | 'PUBLISH' | 'PROFILE' | 'RIDE_DETAILS' | 'PROPOSAL' | 'AUTH' | 'CHAT';

export interface SearchFilters {
  origin: string;
  destination: string;
  date: string;
}
// Types for Kinder mobile app

export interface User {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  interests: Interest[];
  eventsAttended: number;
  eventsHosted: number;
  connectionsMade: number;
  badges: Badge[];
  availability: string[];
  joinedDate: string;
}

export interface Interest {
  name: string;
  intensity: 'casual' | 'passionate' | 'expert';
  icon: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earnedDate: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  host: User;
  venue: Venue;
  date: string;
  time: string;
  maxAttendees: number;
  currentAttendees: User[];
  vibeTags: string[];
  eventType: string;
  isAIRecommended?: boolean;
  matchScore?: number;
  whatToExpect: string[];
  conversationStarters: string[];
}

export interface Venue {
  name: string;
  address: string;
  distance: string;
  lat: number;
  lng: number;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
}

export interface Chat {
  id: string;
  type: 'group' | 'direct';
  name: string;
  participants: User[];
  lastMessage: Message;
  unreadCount: number;
  eventId?: string;
}

export interface OnboardingData {
  reasons: string[];
  rechargeStyle: string;
  weekendVibes: string[];
  interests: { name: string; intensity: 'casual' | 'passionate' | 'expert' }[];
  name: string;
  bio: string;
  avatar: string;
}

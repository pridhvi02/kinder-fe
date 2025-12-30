// Mock data for Kinder mobile app

import { User, Event, Chat, Interest, Badge } from '../types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    bio: 'Book lover, coffee enthusiast, and weekend hiker. Always up for trying new restaurants!',
    interests: [
      { name: 'Reading', intensity: 'passionate', icon: '📚' },
      { name: 'Hiking', intensity: 'casual', icon: '🥾' },
      { name: 'Coffee', intensity: 'expert', icon: '☕' },
      { name: 'Photography', intensity: 'casual', icon: '📷' },
    ],
    eventsAttended: 12,
    eventsHosted: 5,
    connectionsMade: 28,
    badges: [
      { id: '1', name: 'Social Explorer', icon: '🧭', description: 'Attended 10+ events', earnedDate: '2024-01-15' },
      { id: '2', name: 'Community Builder', icon: '🏗️', description: 'Hosted 5+ events', earnedDate: '2024-02-20' },
    ],
    availability: ['Weekday evenings', 'Weekends'],
    joinedDate: '2023-10-15',
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    bio: 'Tech enthusiast and board game fanatic. Love meeting people who enjoy deep conversations.',
    interests: [
      { name: 'Board Games', intensity: 'expert', icon: '🎲' },
      { name: 'Technology', intensity: 'passionate', icon: '💻' },
      { name: 'Cooking', intensity: 'casual', icon: '👨‍🍳' },
    ],
    eventsAttended: 8,
    eventsHosted: 3,
    connectionsMade: 15,
    badges: [
      { id: '3', name: 'Regular', icon: '⭐', description: 'Active for 3+ months', earnedDate: '2024-01-10' },
    ],
    availability: ['Weekends'],
    joinedDate: '2023-11-20',
  },
  {
    id: '3',
    name: 'Emma Williams',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    bio: 'Yoga instructor and plant mom. Looking for creative souls to share experiences with.',
    interests: [
      { name: 'Yoga', intensity: 'expert', icon: '🧘' },
      { name: 'Art', intensity: 'passionate', icon: '🎨' },
      { name: 'Plants', intensity: 'passionate', icon: '🌿' },
    ],
    eventsAttended: 15,
    eventsHosted: 8,
    connectionsMade: 35,
    badges: [
      { id: '1', name: 'Social Explorer', icon: '🧭', description: 'Attended 10+ events', earnedDate: '2023-12-01' },
      { id: '2', name: 'Community Builder', icon: '🏗️', description: 'Hosted 5+ events', earnedDate: '2024-01-15' },
      { id: '4', name: 'Warmth Champion', icon: '💛', description: '5-star host rating', earnedDate: '2024-02-01' },
    ],
    availability: ['Mornings', 'Weekday evenings'],
    joinedDate: '2023-09-01',
  },
  {
    id: '4',
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
    bio: 'New to the city! Foodie, runner, and amateur guitarist looking to make friends.',
    interests: [
      { name: 'Running', intensity: 'passionate', icon: '🏃' },
      { name: 'Music', intensity: 'casual', icon: '🎸' },
      { name: 'Food', intensity: 'passionate', icon: '🍕' },
    ],
    eventsAttended: 4,
    eventsHosted: 1,
    connectionsMade: 8,
    badges: [
      { id: '5', name: 'Newcomer', icon: '🌟', description: 'First month on Kinder', earnedDate: '2024-02-15' },
    ],
    availability: ['Mornings', 'Weekends'],
    joinedDate: '2024-02-01',
  },
  {
    id: '5',
    name: 'Jordan Lee',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face',
    bio: 'Graphic designer who loves exploring art galleries and trying new cuisines.',
    interests: [
      { name: 'Design', intensity: 'expert', icon: '✏️' },
      { name: 'Art', intensity: 'passionate', icon: '🎨' },
      { name: 'Food', intensity: 'casual', icon: '🍜' },
    ],
    eventsAttended: 10,
    eventsHosted: 4,
    connectionsMade: 22,
    badges: [
      { id: '1', name: 'Social Explorer', icon: '🧭', description: 'Attended 10+ events', earnedDate: '2024-02-10' },
    ],
    availability: ['Weekday evenings', 'Weekends'],
    joinedDate: '2023-12-01',
  },
];

export const currentUser: User = mockUsers[0];

// Mock Events
export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Coffee & Conversations',
    description: 'A relaxed morning coffee meetup for book lovers. We\'ll share our recent reads and recommendations in a cozy café setting.',
    host: mockUsers[2],
    venue: {
      name: 'Blue Bottle Coffee',
      address: '123 Main Street',
      distance: '0.5 mi',
      lat: 37.7849,
      lng: -122.4094,
    },
    date: '2024-03-15',
    time: '10:00 AM',
    maxAttendees: 6,
    currentAttendees: [mockUsers[3], mockUsers[4]],
    vibeTags: ['Relaxed', 'Intellectual', 'Cozy'],
    eventType: 'Coffee Chat',
    isAIRecommended: true,
    matchScore: 92,
    whatToExpect: [
      'Casual introductions over coffee',
      'Share your current read',
      'Book recommendations exchange',
      'No pressure to finish early',
    ],
    conversationStarters: [
      'What book changed your perspective recently?',
      'Do you prefer fiction or non-fiction?',
      'What\'s your favorite reading spot?',
    ],
  },
  {
    id: '2',
    title: 'Sunset Trail Walk',
    description: 'Easy-paced evening hike with stunning sunset views. Perfect for those who enjoy nature and meaningful conversations.',
    host: mockUsers[0],
    venue: {
      name: 'Twin Peaks Trailhead',
      address: 'Twin Peaks Blvd',
      distance: '2.3 mi',
      lat: 37.7544,
      lng: -122.4477,
    },
    date: '2024-03-16',
    time: '5:30 PM',
    maxAttendees: 8,
    currentAttendees: [mockUsers[1], mockUsers[2], mockUsers[4]],
    vibeTags: ['Active', 'Nature', 'Social'],
    eventType: 'Walking Group',
    isAIRecommended: true,
    matchScore: 88,
    whatToExpect: [
      '45-minute easy trail walk',
      'Beautiful sunset photo opportunities',
      'Walking at a conversational pace',
      'Optional dinner after',
    ],
    conversationStarters: [
      'What\'s your favorite outdoor memory?',
      'Do you have any hiking bucket list spots?',
      'Are you a sunrise or sunset person?',
    ],
  },
  {
    id: '3',
    title: 'Board Game Night',
    description: 'An evening of strategy games and laughs! All skill levels welcome. Games provided, just bring your competitive spirit.',
    host: mockUsers[1],
    venue: {
      name: 'The Game Parlor',
      address: '456 Oak Avenue',
      distance: '1.1 mi',
      lat: 37.7699,
      lng: -122.4269,
    },
    date: '2024-03-17',
    time: '7:00 PM',
    maxAttendees: 6,
    currentAttendees: [mockUsers[0]],
    vibeTags: ['Fun', 'Competitive', 'Casual'],
    eventType: 'Game Night',
    matchScore: 75,
    whatToExpect: [
      'Welcome drink and snacks',
      '2-3 different games throughout the night',
      'Friendly competition',
      'All skill levels welcome',
    ],
    conversationStarters: [
      'What\'s your favorite board game growing up?',
      'Are you team strategy or team luck?',
      'What\'s your gaming hot take?',
    ],
  },
];

// Mock Chats
export const mockChats: Chat[] = [
  {
    id: '1',
    type: 'group',
    name: 'Coffee & Conversations',
    participants: [mockUsers[2], mockUsers[3], mockUsers[4]],
    lastMessage: {
      id: '1',
      senderId: '3',
      content: 'Can\'t wait to see everyone tomorrow! ☕',
      timestamp: '2024-03-14T18:30:00',
    },
    unreadCount: 2,
    eventId: '1',
  },
  {
    id: '2',
    type: 'group',
    name: 'Sunset Trail Walk',
    participants: [mockUsers[0], mockUsers[1], mockUsers[2], mockUsers[4]],
    lastMessage: {
      id: '2',
      senderId: '2',
      content: 'Should I bring snacks for after?',
      timestamp: '2024-03-14T15:45:00',
    },
    unreadCount: 0,
    eventId: '2',
  },
  {
    id: '3',
    type: 'direct',
    name: 'Marcus Johnson',
    participants: [mockUsers[1]],
    lastMessage: {
      id: '3',
      senderId: '2',
      content: 'Great meeting you at the hike! Want to grab coffee sometime?',
      timestamp: '2024-03-13T20:00:00',
    },
    unreadCount: 1,
  },
];

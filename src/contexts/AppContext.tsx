import React, { createContext, useContext, useState, ReactNode } from 'react';
import { OnboardingData, User } from '../types';
import { currentUser as defaultUser } from '../data/mockData';

interface AppContextType {
  isOnboarded: boolean;
  setIsOnboarded: (value: boolean) => void;
  onboardingData: OnboardingData;
  setOnboardingData: (data: Partial<OnboardingData>) => void;
  currentUser: User;
  setCurrentUser: (user: User) => void;
  joinedEvents: string[];
  joinEvent: (eventId: string) => void;
  leaveEvent: (eventId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [onboardingData, setOnboardingDataState] = useState<OnboardingData>({
    reasons: [],
    rechargeStyle: '',
    weekendVibes: [],
    interests: [],
    name: '',
    bio: '',
    avatar: '',
  });
  const [currentUser, setCurrentUser] = useState<User>(defaultUser);
  const [joinedEvents, setJoinedEvents] = useState<string[]>(['2']);

  const setOnboardingData = (data: Partial<OnboardingData>) => {
    setOnboardingDataState(prev => ({ ...prev, ...data }));
  };

  const joinEvent = (eventId: string) => {
    setJoinedEvents(prev => [...prev, eventId]);
  };

  const leaveEvent = (eventId: string) => {
    setJoinedEvents(prev => prev.filter(id => id !== eventId));
  };

  return (
    <AppContext.Provider
      value={{
        isOnboarded,
        setIsOnboarded,
        onboardingData,
        setOnboardingData,
        currentUser,
        setCurrentUser,
        joinedEvents,
        joinEvent,
        leaveEvent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

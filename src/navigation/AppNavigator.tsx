import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../contexts/AppContext';

// Onboarding screens
import WelcomeScreen from '../pages/onboarding/Welcome';
import ReasonsScreen from '../pages/onboarding/Reasons';
import RechargeScreen from '../pages/onboarding/Recharge';
import WeekendScreen from '../pages/onboarding/Weekend';
import ProfileScreen from '../pages/onboarding/Profile';

// Main app navigator
import MainNavigator from './MainNavigator';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { isOnboarded } = useApp();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isOnboarded ? (
          // Onboarding flow
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Reasons" component={ReasonsScreen} />
            <Stack.Screen name="Recharge" component={RechargeScreen} />
            <Stack.Screen name="Weekend" component={WeekendScreen} />
            <Stack.Screen name="OnboardingProfile" component={ProfileScreen} />
          </>
        ) : (
          // Main app
          <Stack.Screen name="Main" component={MainNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

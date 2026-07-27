import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootStack from './navigation/RootStack';
import { ProfileProvider } from './contexts/ProfileContext';

export default function App() {
  return (
    <ProfileProvider>
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
    </ProfileProvider>
  );
}

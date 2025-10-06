import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as SecureStore from 'expo-secure-store';
import useAppStore from './store/useStore';
import LoginScreen from './screens/LoginScreen';
import PlaylistScreen from './screens/PlaylistScreen';
import MixScreen from './screens/MixScreen';
import SettingsScreen from './screens/SettingsScreen';
import { SPOTIFY_BLACK, SPOTIFY_GREEN } from './theme/colors';

const Stack = createNativeStackNavigator();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: SPOTIFY_BLACK,
    primary: SPOTIFY_GREEN,
    card: '#000000',
    text: '#ffffff',
    border: '#222'
  }
};

export default function App() {
  const accessToken = useAppStore((s) => s.auth.accessToken);
  const setAuthFromStorage = useAppStore((s) => s.setAuthFromStorage);

  useEffect(() => {
    setAuthFromStorage();
  }, [setAuthFromStorage]);

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style="light" />
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#000' }, headerTintColor: '#fff' }}>
        {!accessToken ? (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        ) : (
          <>
            <Stack.Screen name="Playlists" component={PlaylistScreen} options={{ title: 'Your Playlists' }} />
            <Stack.Screen name="Mix" component={MixScreen} options={{ title: 'Passenger DJ' }} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

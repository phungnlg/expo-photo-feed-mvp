import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useAuthStore } from '../stores/authStore';
import { SignInScreen } from '../screens/SignInScreen';
import { FeedScreen } from '../screens/FeedScreen';
import { NewPostScreen } from '../screens/NewPostScreen';
import { ProfileScreen } from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

function tabIcon(label: string): React.ReactElement {
  return <Text style={{ fontSize: 18 }}>{label}</Text>;
}

export function RootNavigator(): React.ReactElement {
  const user = useAuthStore((s) => s.user);
  const hydrated = useAuthStore((s) => s.hydrated);

  if (!hydrated) return <></>;

  if (!user) {
    return (
      <NavigationContainer>
        <SignInScreen />
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#10B981',
        }}
      >
        <Tab.Screen
          name="Feed"
          component={FeedScreen}
          options={{ tabBarIcon: () => tabIcon('🏠') }}
        />
        <Tab.Screen
          name="Post"
          component={NewPostScreen}
          options={{ tabBarIcon: () => tabIcon('➕') }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ tabBarIcon: () => tabIcon('👤') }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

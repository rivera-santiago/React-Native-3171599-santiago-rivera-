import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootTabParamList, HomeStackParamList } from './types';
import { Ionicons } from '@expo/vector-icons';
import { useSavedStore } from '../stores/savedStore';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';

const Stack = createNativeStackNavigator<HomeStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

function HomeStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="HomeList" 
        component={HomeScreen} 
        options={{ title: 'Rutas Escolares' }} 
      />
      <Stack.Screen 
        name="Detail" 
        component={DetailScreen} 
        options={({ route }) => ({ title: route.params.route.name })} 
      />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  const savedCount = useSavedStore((state) => state.savedRoutes.length);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'bus-outline';

          if (route.name === 'HomeStack') {
            iconName = focused ? 'bus' : 'bus-outline';
          } else if (route.name === 'Saved') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2f95dc',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="HomeStack" 
        component={HomeStackNavigator} 
        options={{ title: 'Rutas' }} 
      />
      <Tab.Screen 
        name="Saved" 
        component={SavedScreen} 
        options={{ 
          title: 'Mis Rutas',
          headerShown: true,
          tabBarBadge: savedCount > 0 ? savedCount : undefined,
        }} 
      />
    </Tab.Navigator>
  );
}

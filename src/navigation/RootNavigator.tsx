import React from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Ionicons from '@expo/vector-icons/Ionicons';

import HomeScreen from '../screens/HomeScreen';

import DetailScreen from '../screens/DetailScreen';

import FavoritesScreen from '../screens/FavoritesScreen';

import {
  RootTabParamList,
  HomeStackParamList,
} from './types';

const Tab =
  createBottomTabNavigator<RootTabParamList>();

const Stack =
  createNativeStackNavigator<HomeStackParamList>();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name='Inicio'
        component={HomeScreen}
        options={{
          title: 'Rutas Escolares',

          headerStyle: {
            backgroundColor: '#61DAFB',
          },

          headerTintColor: '#FFF',

          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />

      <Stack.Screen
        name='Detalle'
        component={DetailScreen}
        options={{
          title: 'Detalle de Ruta',

          headerStyle: {
            backgroundColor: '#61DAFB',
          },

          headerTintColor: '#FFF',

          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor:
          '#61DAFB',

        tabBarInactiveTintColor:
          '#999',

        tabBarStyle: {
          height: 75,

          paddingBottom: 12,

          paddingTop: 8,

          position: 'absolute',

          bottom: 10,

          left: 10,

          right: 10,

          borderRadius: 20,

          backgroundColor: '#FFF',

          elevation: 10,
        },

        tabBarLabelStyle: {
          fontSize: 13,

          fontWeight: '600',
        },

        tabBarIcon: ({
          color,
          size,
        }) => {
          let iconName: any;

          if (
            route.name ===
            'HomeTab'
          ) {
            iconName = 'home';
          } else {
            iconName =
              'heart-circle';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name='HomeTab'
        component={HomeStack}
        options={{
          title: 'Inicio',

          headerShown: false,
        }}
      />

      <Tab.Screen
        name='Favoritos'
        component={
          FavoritesScreen
        }
        options={{
          title: 'Favoritos',
        }}
      />
    </Tab.Navigator>
  );
}
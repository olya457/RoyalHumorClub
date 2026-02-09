import React from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { MainTabParamList } from './types';

import MenuScreen from '../screens/MenuScreen';
import StoriesScreen from '../screens/StoriesScreen';
import StatisticsScreen from '../screens/StatisticsScreen';
import JokesScreen from '../screens/JokesScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();
const ICON_HOME_ACTIVE = require('../assets/tab_home_active.png');
const ICON_HOME_INACTIVE = require('../assets/tab_home_inactive.png');

const ICON_BOOK_ACTIVE = require('../assets/tab_book_active.png');
const ICON_BOOK_INACTIVE = require('../assets/tab_book_inactive.png');

const ICON_STATS_ACTIVE = require('../assets/tab_stats_active.png');
const ICON_STATS_INACTIVE = require('../assets/tab_stats_inactive.png');

const ICON_JOKES_ACTIVE = require('../assets/tab_jokes_active.png');
const ICON_JOKES_INACTIVE = require('../assets/tab_jokes_inactive.png');

const ICON_SETTINGS_ACTIVE = require('../assets/tab_settings_active.png');
const ICON_SETTINGS_INACTIVE = require('../assets/tab_settings_inactive.png');
function TabIcon({
  focused,
  activeSrc,
  inactiveSrc,
}: {
  focused: boolean;
  activeSrc: any;
  inactiveSrc: any;
}) {
  return (
    <View style={styles.iconWrap}>
      <Image source={focused ? activeSrc : inactiveSrc} style={styles.icon} />
    </View>
  );
}

export default function MainTabs() {
  const insets = useSafeAreaInsets();
  const baseBottomGap = 30;
  const iosDrop = 20;
  const bottomGap = Platform.OS === 'ios' ? Math.max(0, baseBottomGap - iosDrop) : baseBottomGap;
  const height = Platform.OS === 'ios' ? 66 : 64;
  const side = 18;
  const bottomSafe = insets.bottom ? Math.min(insets.bottom, 12) : 0;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,

        tabBarStyle: [
          styles.tabBar,
          {
            left: side,
            right: side,
            height,
            bottom: bottomGap + bottomSafe,
          },
        ],

        tabBarActiveTintColor: undefined,
        tabBarInactiveTintColor: undefined,
      }}
    >
      <Tab.Screen
        name="Menu"
        component={MenuScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} activeSrc={ICON_HOME_ACTIVE} inactiveSrc={ICON_HOME_INACTIVE} />
          ),
        }}
      />

      <Tab.Screen
        name="Stories"
        component={StoriesScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} activeSrc={ICON_BOOK_ACTIVE} inactiveSrc={ICON_BOOK_INACTIVE} />
          ),
        }}
      />

      <Tab.Screen
        name="Statistics"
        component={StatisticsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} activeSrc={ICON_STATS_ACTIVE} inactiveSrc={ICON_STATS_INACTIVE} />
          ),
        }}
      />

      <Tab.Screen
        name="Jokes"
        component={JokesScreen}
        options={{
          title: 'My Jokes',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} activeSrc={ICON_JOKES_ACTIVE} inactiveSrc={ICON_JOKES_INACTIVE} />
          ),
        }}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} activeSrc={ICON_SETTINGS_ACTIVE} inactiveSrc={ICON_SETTINGS_INACTIVE} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    backgroundColor: '#8A1313', 
    borderTopWidth: 0,

    borderRadius: 22,
    paddingHorizontal: 12,

    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.22,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },

  iconWrap: {
    width: 56,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20, 
  },
  icon: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
});

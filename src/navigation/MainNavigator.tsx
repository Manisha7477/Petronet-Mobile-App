import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/config';

// Screen imports
import DashboardScreen from '@/screens/Dashboard/DashboardScreen';
import GatePassNavigator from './GatePassNavigator';
import MOCNavigator from './MOCNavigator';
import LeaveNavigator from './LeaveNavigator';
import TravelNavigator from './TravelNavigator';
import ProfileScreen from '@/screens/Profile/ProfileScreen';
import NotificationsScreen from '@/screens/Notifications/NotificationsScreen';
import SettingsScreen from '@/screens/Settings/SettingsScreen';
import CustomDrawerContent from '@/components/Navigation/CustomDrawerContent';
import CustomHeader from '@/components/Navigation/CustomHeader';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;

          switch (route.name) {
            case 'Dashboard':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'GatePass':
              iconName = focused ? 'document-text' : 'document-text-outline';
              break;
            case 'MOC':
              iconName = focused ? 'construct' : 'construct-outline';
              break;
            case 'Leave':
              iconName = focused ? 'calendar' : 'calendar-outline';
              break;
            case 'Travel':
              iconName = focused ? 'airplane' : 'airplane-outline';
              break;
            default:
              iconName = 'help-circle-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="GatePass" component={GatePassNavigator} />
      <Tab.Screen name="MOC" component={MOCNavigator} />
      <Tab.Screen name="Leave" component={LeaveNavigator} />
      <Tab.Screen name="Travel" component={TravelNavigator} />
    </Tab.Navigator>
  );
}

export default function MainNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerStyle: {
          width: 280,
        },
        header: () => <CustomHeader />,
        headerShown: true,
      }}
    >
      <Drawer.Screen
        name="Home"
        component={TabNavigator}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="notifications-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
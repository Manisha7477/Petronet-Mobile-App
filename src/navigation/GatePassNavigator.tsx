import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import GatePassListScreen from '@/screens/GatePass/GatePassListScreen'
import GatePassDetailScreen from '@/screens/GatePass/GatePassDetailScreen';
import GatePassInwardCreateScreen from '@/screens/GatePass/GatePassInwardCreateScreen';
import GatePassOutwardCreateScreen from '@/screens/GatePass/GatePassOutwardCreateScreen';
import GatePassReturnableCreateScreen from '@/screens/GatePass/GatePassReturnableCreateScreen';
import { COLORS } from '@/constants/config';

const Stack = createStackNavigator();

export default function GatePassNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          // backgroundColor: COLORS.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="GatePassList"
        component={GatePassListScreen}
        options={{ title: 'Gate Pass Management' }}
      />
      <Stack.Screen
        name="GatePassDetail"
        component={GatePassDetailScreen}
        options={{ title: 'Gate Pass Details' }}
      />
      <Stack.Screen
        name="GatePassInwardCreate"
        component={GatePassInwardCreateScreen}
        options={{ title: 'Create Inward Gate Pass' }}
      />
      <Stack.Screen
        name="GatePassOutwardCreate"
        component={GatePassOutwardCreateScreen}
        options={{ title: 'Create Outward Gate Pass' }}
      />
      <Stack.Screen
        name="GatePassReturnableCreate"
        component={GatePassReturnableCreateScreen}
        options={{ title: 'Create Returnable Gate Pass' }}
      />
    </Stack.Navigator>
  );
}

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MOCListScreen from '@/screens/MOC/MOCListScreen';
import MOCDetailScreen from '@/screens/MOC/MOCDetailScreen';
import MOCCreateScreen from '@/screens/MOC/MOCCreateScreen';
import MOCApprovalScreen from '@/screens/MOC/MOCApprovalScreen';
import MOCReviewScreen from '@/screens/MOC/MOCReviewScreen';
import MOCClosureScreen from '@/screens/MOC/MOCClosureScreen';
import { COLORS } from '@/constants/config';

const Stack = createStackNavigator();

export default function MOCNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="MOCList"
        component={MOCListScreen}
        options={{ title: 'Management of Changes' }}
      />
      <Stack.Screen
        name="MOCDetail"
        component={MOCDetailScreen}
        options={{ title: 'MOC Details' }}
      />
      <Stack.Screen
        name="MOCCreate"
        component={MOCCreateScreen}
        options={{ title: 'Create MOC Request' }}
      />
      <Stack.Screen
        name="MOCApproval"
        component={MOCApprovalScreen}
        options={{ title: 'MOC Approval' }}
      />
      <Stack.Screen
        name="MOCReview"
        component={MOCReviewScreen}
        options={{ title: 'MOC Review' }}
      />
      <Stack.Screen
        name="MOCClosure"
        component={MOCClosureScreen}
        options={{ title: 'MOC Closure' }}
      />
    </Stack.Navigator>
  );
}

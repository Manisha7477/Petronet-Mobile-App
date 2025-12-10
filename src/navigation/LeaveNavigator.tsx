import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LeaveListScreen from '@/screens/Leave/LeaveListScreen';
import LeaveApplyScreen from '@/screens/Leave/LeaveApplyScreen';
import LeaveDetailScreen from '@/screens/Leave/LeaveDetailScreen';
import LeaveCalendarScreen from '@/screens/Leave/LeaveCalendarScreen';
import LeaveApprovalScreen from '@/screens/Leave/LeaveApprovalScreen';
import { COLORS } from '@/constants/config';

const Stack = createStackNavigator();

export default function LeaveNavigator() {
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
        name="LeaveList"
        component={LeaveListScreen}
        options={{ title: 'Leave Management' }}
      />
      <Stack.Screen
        name="LeaveApply"
        component={LeaveApplyScreen}
        options={{ title: 'Apply Leave' }}
      />
      <Stack.Screen
        name="LeaveDetail"
        component={LeaveDetailScreen}
        options={{ title: 'Leave Details' }}
      />
      <Stack.Screen
        name="LeaveCalendar"
        component={LeaveCalendarScreen}
        options={{ title: 'Leave Calendar' }}
      />
      <Stack.Screen
        name="LeaveApproval"
        component={LeaveApprovalScreen}
        options={{ title: 'Leave Approval' }}
      />
    </Stack.Navigator>
  );
}

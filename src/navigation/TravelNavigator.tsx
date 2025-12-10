import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text, TouchableOpacity } from 'react-native';
import TravelListScreen from '@/screens/Travel/TravelListScreen';
import TravelCreateScreen from '@/screens/Travel/TravelCreateScreen';
import TravelDetailScreen from '@/screens/Travel/TravelDetailScreen';
import ExpenseClaimScreen from '@/screens/Travel/ExpenseClaimScreen';
import DailyAllowanceScreen from '@/screens/Travel/DailyAllowanceScreen';
import MealAllowanceScreen from '@/screens/Travel/MealAllowanceScreen';
import { COLORS } from '@/constants/config';

const Stack = createStackNavigator();

export default function TravelNavigator() {
  return (
    <Stack.Navigator
      screenOptions={({ navigation }) => ({
        headerStyle: {
          backgroundColor: '#fff',
          borderBottomColor: '#f5f5f5',
        },
        headerTintColor: COLORS.primary,
        headerTitleStyle: {
          fontWeight: 'bold',
          color: COLORS.text,
        },
        headerShadowVisible: true,

        // ✅ THREE BUTTONS IN HEADER RIGHT
        headerRight: () => (
          <View style={{ flexDirection: 'row', gap: 8, marginRight: 10 }}>
            <TouchableOpacity
              onPress={() => navigation.navigate('TravelList')}
            >
              <Text style={{ color: COLORS.primary, fontWeight: '600' }}>
                Travel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('MealAllowance')}
            >
              <Text style={{ color: COLORS.primary, fontWeight: '600' }}>
                Meal
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('DailyAllowance')}
            >
              <Text style={{ color: COLORS.primary, fontWeight: '600' }}>
                Daily
              </Text>
            </TouchableOpacity>
          </View>
        ),
      })}
    >
      <Stack.Screen
        name="TravelList"
        component={TravelListScreen}
        options={{ title: 'Travel Expense' }}
      />
      <Stack.Screen
        name="TravelCreate"
        component={TravelCreateScreen}
        options={{ title: 'Create Travel Request' }}
      />
      <Stack.Screen
        name="TravelDetail"
        component={TravelDetailScreen}
        options={{ title: 'Travel Details' }}
      />
      <Stack.Screen
        name="ExpenseClaim"
        component={ExpenseClaimScreen}
        options={{ title: 'Expense Claim' }}
      />
      <Stack.Screen
        name="DailyAllowance"
        component={DailyAllowanceScreen}
        options={{ title: 'Daily Allowance' }}
      />
      <Stack.Screen
        name="MealAllowance"
        component={MealAllowanceScreen}
        options={{ title: 'Meal Allowance' }}
      />
    </Stack.Navigator>
  );
}

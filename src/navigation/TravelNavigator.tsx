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
          borderBottomWidth: 1,
          borderBottomColor: COLORS.border,
        },
        headerTintColor: COLORS.primary,
        headerShadowVisible: true,

        // 👇 Reduce space between back arrow and title
        headerLeftContainerStyle: {
          paddingLeft: 0,
        },
        headerTitleContainerStyle: {
          paddingLeft: 0,
          left: 0,
        },

        // 👇 Right buttons
        headerRight: () => (
          <View style={{ flexDirection: 'row', gap: 3, marginRight: 10 }}>
            {[
              { label: "Travel", route: "TravelCreate" },
              { label: "Meal", route: "MealAllowance" },
              { label: "Daily", route: "DailyAllowance" },
            ].map((item) => (
              <TouchableOpacity
                key={item.route}
                onPress={() => navigation.navigate(item.route)}
                style={{
                  backgroundColor: COLORS.primary,
                  paddingVertical: 6,
                  paddingHorizontal: 10,
                  borderRadius: 6,
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "600", fontSize: 12 }}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ),
      })}
    >
      <Stack.Screen
        name="TravelList"
        component={TravelListScreen}
        options={{
          title: 'Travel Expense',
          headerTitleStyle: { fontWeight: 'bold', color: COLORS.text, fontSize: 24 }, // Bigger title
        }}
      />
      <Stack.Screen
        name="TravelCreate"
        component={TravelCreateScreen}
        options={{ presentation: 'modal', headerShown: false }}
      />
      <Stack.Screen
        name="TravelDetail"
        component={TravelDetailScreen}
        options={{
          title: 'Travel Details',
          headerTitleStyle: { fontWeight: 'bold', color: COLORS.text, fontSize: 18 },
        }}
      />
      <Stack.Screen
        name="ExpenseClaim"
        component={ExpenseClaimScreen}
        options={{
          title: 'Expense Claim',
          headerTitleStyle: { fontWeight: 'bold', color: COLORS.text, fontSize: 18 },
        }}
      />
      <Stack.Screen
        name="DailyAllowance"
        component={DailyAllowanceScreen}
        options={{
          title: 'Daily Allowance',
          headerTitleStyle: { fontWeight: 'bold', color: COLORS.text, fontSize: 18 },
        }}
      />
      <Stack.Screen
        name="MealAllowance"
        component={MealAllowanceScreen}
        options={{
          title: 'Meal Allowance',
          headerTitleStyle: { fontWeight: 'bold', color: COLORS.text, fontSize: 18 },
        }}
      />
    </Stack.Navigator>
  );
}

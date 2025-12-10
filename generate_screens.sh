#!/bin/bash

# Create directory structure
mkdir -p src/screens/{Auth,Dashboard,GatePass,MOC,Leave,Travel,Profile,Notifications,Settings}
mkdir -p src/components/{common,forms,Navigation}
mkdir -p src/hooks
mkdir -p src/types
mkdir -p src/utils
mkdir -p assets

# Create placeholder screens
screens=(
  "Auth/ForgotPasswordScreen"
  "Auth/ResetPasswordScreen"
  "Dashboard/DashboardScreen"
  "GatePass/GatePassListScreen"
  "GatePass/GatePassDetailScreen"
  "GatePass/GatePassInwardCreateScreen"
  "GatePass/GatePassOutwardCreateScreen"
  "GatePass/GatePassReturnableCreateScreen"
  "MOC/MOCListScreen"
  "MOC/MOCDetailScreen"
  "MOC/MOCCreateScreen"
  "MOC/MOCApprovalScreen"
  "MOC/MOCReviewScreen"
  "MOC/MOCClosureScreen"
  "Leave/LeaveListScreen"
  "Leave/LeaveApplyScreen"
  "Leave/LeaveDetailScreen"
  "Leave/LeaveCalendarScreen"
  "Leave/LeaveApprovalScreen"
  "Travel/TravelListScreen"
  "Travel/TravelCreateScreen"
  "Travel/TravelDetailScreen"
  "Travel/ExpenseClaimScreen"
  "Travel/DailyAllowanceScreen"
  "Travel/MealAllowanceScreen"
  "Profile/ProfileScreen"
  "Notifications/NotificationsScreen"
  "Settings/SettingsScreen"
)

for screen in "${screens[@]}"; do
  filename="src/screens/${screen}.tsx"
  screenname=$(basename "$screen" .tsx)
  
  cat > "$filename" << SCREEN_EOF
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '@/constants/config';

export default function ${screenname}() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>${screenname}</Text>
      <Text style={styles.subtext}>Screen implementation goes here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  subtext: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
});
SCREEN_EOF
  
  echo "Created $filename"
done

echo "All screen files created successfully!"

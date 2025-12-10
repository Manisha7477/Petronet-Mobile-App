import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '@/constants/config';

export default function GatePassReturnableCreateScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>GatePassReturnableCreateScreen</Text>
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

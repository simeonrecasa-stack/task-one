
// ===================== Main.js =====================
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Main({ setIsLoggedIn }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Main Page 🎉</Text>
      <Button title="Logout" onPress={() => setIsLoggedIn(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, marginBottom: 20 },
});

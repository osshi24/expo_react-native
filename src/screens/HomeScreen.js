import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Home Screen</Text>
      <Text style={styles.subtitle}>Welcome to your Expo App!</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          This is a basic Expo + React Native setup with:
        </Text>
        <Text style={styles.listItem}>✓ React Navigation</Text>
        <Text style={styles.listItem}>✓ Bottom Tab Navigation</Text>
        <Text style={styles.listItem}>✓ Clean folder structure</Text>
        <Text style={styles.listItem}>✓ Sample screens</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Profile')}
      >
        <Text style={styles.buttonText}>Go to Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 30,
  },
  infoBox: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
    width: '100%',
  },
  infoText: {
    fontSize: 16,
    marginBottom: 10,
    fontWeight: '600',
  },
  listItem: {
    fontSize: 14,
    color: '#333',
    marginVertical: 5,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

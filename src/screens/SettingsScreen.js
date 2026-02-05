import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function SettingsScreen() {
  const SettingItem = ({ icon, title, subtitle }) => (
    <TouchableOpacity style={styles.settingItem}>
      <View style={styles.settingIcon}>
        <Text style={styles.iconText}>{icon}</Text>
      </View>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Account</Text>
        <SettingItem
          icon="👤"
          title="Edit Profile"
          subtitle="Change your profile information"
        />
        <SettingItem
          icon="🔒"
          title="Privacy"
          subtitle="Manage your privacy settings"
        />
        <SettingItem
          icon="🔔"
          title="Notifications"
          subtitle="Configure notification preferences"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Preferences</Text>
        <SettingItem
          icon="🌙"
          title="Dark Mode"
          subtitle="Toggle dark mode"
        />
        <SettingItem
          icon="🌐"
          title="Language"
          subtitle="Select your language"
        />
        <SettingItem
          icon="📱"
          title="App Version"
          subtitle="1.0.0"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Support</Text>
        <SettingItem
          icon="❓"
          title="Help Center"
          subtitle="Get help and support"
        />
        <SettingItem
          icon="📧"
          title="Contact Us"
          subtitle="Send us a message"
        />
        <SettingItem
          icon="⭐"
          title="Rate App"
          subtitle="Rate us on the app store"
        />
      </View>

      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    marginTop: 20,
    backgroundColor: '#fff',
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#f5f5f5',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  iconText: {
    fontSize: 20,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 3,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  arrow: {
    fontSize: 24,
    color: '#ccc',
  },
  logoutButton: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ff3b30',
  },
  logoutText: {
    color: '#ff3b30',
    fontSize: 16,
    fontWeight: '600',
  },
});

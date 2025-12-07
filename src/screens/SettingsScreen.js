import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function SettingsScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Préférences</Text>
        <TouchableOpacity style={styles.option}>
          <View style={styles.optionLeft}>
            <Text style={styles.optionIcon}>🔔</Text>
            <Text style={styles.optionText}>Notifications</Text>
          </View>
          <Text style={styles.optionArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <View style={styles.optionLeft}>
            <Text style={styles.optionIcon}>🌍</Text>
            <Text style={styles.optionText}>Langue</Text>
          </View>
          <Text style={styles.optionValue}>Français</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <View style={styles.optionLeft}>
            <Text style={styles.optionIcon}>🎨</Text>
            <Text style={styles.optionText}>Thème</Text>
          </View>
          <Text style={styles.optionValue}>Clair</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Compte</Text>
        <TouchableOpacity style={styles.option}>
          <View style={styles.optionLeft}>
            <Text style={styles.optionIcon}>👤</Text>
            <Text style={styles.optionText}>Modifier le profil</Text>
          </View>
          <Text style={styles.optionArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <View style={styles.optionLeft}>
            <Text style={styles.optionIcon}>🔒</Text>
            <Text style={styles.optionText}>Confidentialité</Text>
          </View>
          <Text style={styles.optionArrow}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>À propos</Text>
        <TouchableOpacity style={styles.option}>
          <View style={styles.optionLeft}>
            <Text style={styles.optionIcon}>ℹ️</Text>
            <Text style={styles.optionText}>Version</Text>
          </View>
          <Text style={styles.optionValue}>1.0.0</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <View style={styles.optionLeft}>
            <Text style={styles.optionIcon}>📄</Text>
            <Text style={styles.optionText}>Conditions d'utilisation</Text>
          </View>
          <Text style={styles.optionArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <View style={styles.optionLeft}>
            <Text style={styles.optionIcon}>🔐</Text>
            <Text style={styles.optionText}>Politique de confidentialité</Text>
          </View>
          <Text style={styles.optionArrow}>›</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 20,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 13,
    color: '#666',
    fontWeight: '600',
    paddingHorizontal: 20,
    paddingVertical: 10,
    textTransform: 'uppercase',
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  optionValue: {
    fontSize: 16,
    color: '#666',
  },
  optionArrow: {
    fontSize: 24,
    color: '#ccc',
  },
});
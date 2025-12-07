import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { UserContext } from '../context/UserContext';

export default function ProfileScreen() {
  const { user } = useContext(UserContext);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.pseudo?.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={styles.name}>{user?.pseudo}</Text>
        <Text style={styles.role}>Étudiant</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📋 Informations personnelles</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Pseudo</Text>
          <Text style={styles.value}>{user?.pseudo}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Statut</Text>
          <Text style={styles.value}>Étudiant</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Niveau</Text>
          <Text style={styles.value}>Licence 3</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Année</Text>
          <Text style={styles.value}>2024-2025</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Statistiques</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Cours</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>29</Text>
            <Text style={styles.statLabel}>ECTS</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>15.2</Text>
            <Text style={styles.statLabel}>Moyenne</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎯 Progression</Text>
        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Semestre 1</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '75%' }]} />
          </View>
          <Text style={styles.progressPercent}>75%</Text>
        </View>
        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Semestre 2</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '30%' }]} />
          </View>
          <Text style={styles.progressPercent}>30%</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f5f5' 
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 30,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  role: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
  },
  section: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 15,
    color: '#666',
  },
  value: {
    fontSize: 15,
    color: '#333',
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statBox: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  progressLabel: {
    fontSize: 14,
    color: '#666',
    width: 100,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginHorizontal: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 4,
  },
  progressPercent: {
    fontSize: 14,
    color: '#666',
    width: 45,
    textAlign: 'right',
  },
});
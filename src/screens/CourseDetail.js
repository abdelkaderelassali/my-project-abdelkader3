import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function CourseDetail({ route }) {
  const { course } = route.params || { course: null };

  if (!course) return (
    <View style={styles.container}>
      <Text style={styles.errorText}>Aucune donnée de cours</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{course.title}</Text>
        <View style={styles.headerInfo}>
          <View style={styles.infoBadge}>
            <Text style={styles.infoBadgeText}>{course.credits} ECTS</Text>
          </View>
          <Text style={styles.prof}>👨‍🏫 {course.prof}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📋 Description</Text>
        <Text style={styles.text}>
          Ce cours couvre les aspects fondamentaux de {course.title}. {course.summary}
        </Text>
        <Text style={[styles.text, { marginTop: 10 }]}>
          Les étudiants apprendront les concepts clés et les applications pratiques
          de cette discipline à travers des cours magistraux et des travaux pratiques.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎯 Objectifs d'apprentissage</Text>
        <Text style={styles.bulletPoint}>• Comprendre les concepts théoriques fondamentaux</Text>
        <Text style={styles.bulletPoint}>• Appliquer les connaissances dans des situations pratiques</Text>
        <Text style={styles.bulletPoint}>• Développer des compétences d'analyse critique</Text>
        <Text style={styles.bulletPoint}>• Maîtriser les outils et méthodes du domaine</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📅 Horaire</Text>
        <Text style={styles.scheduleText}>Lundi : 14h00 - 16h00</Text>
        <Text style={styles.scheduleText}>Mercredi : 14h00 - 16h00</Text>
        <Text style={styles.scheduleText}>Salle : B203</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📚 Évaluation</Text>
        <Text style={styles.text}>
          • Contrôle continu : 40%{'\n'}
          • Projet : 30%{'\n'}
          • Examen final : 30%
        </Text>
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
    padding: 20,
    paddingTop: 30,
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoBadge: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  infoBadgeText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  prof: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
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
    marginBottom: 12,
  },
  text: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },
  bulletPoint: {
    fontSize: 15,
    color: '#666',
    lineHeight: 26,
    paddingLeft: 8,
  },
  scheduleText: {
    fontSize: 15,
    color: '#666',
    lineHeight: 24,
    paddingLeft: 8,
  },
  errorText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 50,
  },
});
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const DATA = [
  { id: '1', title: 'Algèbre linéaire', summary: 'Matrices, déterminants, vecteurs', prof: 'Dr. Martin', credits: 6 },
  { id: '2', title: 'Réseaux 2', summary: 'TCP/IP, Routage, Sécurité', prof: 'Dr. Dubois', credits: 5 },
  { id: '3', title: "Systèmes d'exploitation", summary: 'Processus, gestion mémoire', prof: 'Dr. Bernard', credits: 7 },
  { id: '4', title: 'Bases de données', summary: 'SQL, transactions', prof: 'Dr. Thomas', credits: 5 },
  { id: '5', title: 'Programmation Java', summary: 'POO, Collections, Interfaces', prof: 'Dr. Petit', credits: 6 },
];

export default function CoursesScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => navigation.navigate('CourseDetail', { course: item })}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.title}>{item.title}</Text>
        <View style={styles.creditBadge}>
          <Text style={styles.creditText}>{item.credits} ECTS</Text>
        </View>
      </View>
      <Text style={styles.summary}>{item.summary}</Text>
      <Text style={styles.prof}>👨‍🏫 {item.prof}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList 
        data={DATA} 
        keyExtractor={i => i.id} 
        renderItem={renderItem} 
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f5f5' 
  },
  listContent: {
    padding: 16,
  },
  card: { 
    backgroundColor: '#fff', 
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: { 
    fontSize: 18, 
    fontWeight: '700',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  creditBadge: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  creditText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  summary: { 
    marginTop: 4,
    color: '#666',
    fontSize: 14,
    lineHeight: 20,
  },
  prof: {
    marginTop: 8,
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '500',
  },
});
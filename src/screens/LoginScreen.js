import React, { useState, useContext } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { UserContext } from '../context/UserContext';

export default function LoginScreen() {
  const [pseudo, setPseudo] = useState('');
  const { login } = useContext(UserContext);

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.box}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>🎓</Text>
        </View>
        <Text style={styles.title}>Campus App</Text>
        <Text style={styles.subtitle}>Bienvenue ! Connectez-vous pour continuer</Text>
        
        <Text style={styles.label}>Votre pseudo</Text>
        <TextInput
          value={pseudo}
          onChangeText={setPseudo}
          placeholder="Entrez votre pseudo"
          style={styles.input}
          autoCapitalize="none"
        />
        
        <TouchableOpacity
          style={[styles.button, !pseudo.trim() && styles.buttonDisabled]}
          disabled={!pseudo.trim()}
          onPress={() => login(pseudo.trim())}
        >
          <Text style={styles.buttonText}>Se connecter</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#f5f5f5' 
  },
  box: { 
    width: '90%', 
    padding: 30, 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  icon: {
    fontSize: 60,
  },
  title: { 
    fontSize: 28, 
    fontWeight: '800', 
    marginBottom: 8,
    textAlign: 'center',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: { 
    fontSize: 14, 
    marginBottom: 8,
    color: '#333',
    fontWeight: '600',
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ddd', 
    padding: 14, 
    borderRadius: 10, 
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  button: { 
    backgroundColor: '#007AFF', 
    padding: 16, 
    borderRadius: 10, 
    alignItems: 'center' 
  },
  buttonText: { 
    color: '#fff', 
    fontWeight: '700',
    fontSize: 16,
  },
  buttonDisabled: { 
    backgroundColor: '#ccc' 
  }
});
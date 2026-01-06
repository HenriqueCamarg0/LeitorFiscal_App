import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface HomeProps {
  onStart: () => void;
} 

export function Home({ onStart }: HomeProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>LEITOR FISCAL</Text>
      <TouchableOpacity style={styles.button} onPress={onStart}>
        <Text style={styles.buttonText}>ESCANEAR NOVO</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#005bb7', marginBottom: 50 },
  button: { backgroundColor: '#005bb7', padding: 20, borderRadius: 30, elevation: 3 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
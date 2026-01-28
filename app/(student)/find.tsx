import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function FindScreen() {
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1e293b', '#020617']} style={styles.header}>
        <Text style={styles.title}>Find Maestros</Text>
      </LinearGradient>
      
      <View style={styles.content}>
        <Ionicons name="compass" size={64} color="#334155" />
        <Text style={styles.placeholder}>Explore & Marketplace</Text>
        <Text style={styles.subText}>Search for teachers, courses, and resources here.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  header: { padding: 20, paddingTop: 60, paddingBottom: 20 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  placeholder: { color: '#94a3b8', fontSize: 20, marginTop: 20, fontWeight: 'bold' },
  subText: { color: '#64748b', fontSize: 14, textAlign: 'center', marginTop: 10 },
});
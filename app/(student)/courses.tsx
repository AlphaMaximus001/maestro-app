import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CoursesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>My Learning Library</Text>
      <Text style={styles.subText}>(Coming Soon)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F7F9FC' },
  text: { fontSize: 24, fontWeight: 'bold', color: '#2f3542' },
  subText: { fontSize: 16, color: '#888', marginTop: 10 }
});
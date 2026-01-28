import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Student Profile</Text>
      <Text style={styles.subText}>Pravek</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F7F9FC' },
  text: { fontSize: 24, fontWeight: 'bold', color: '#2f3542' },
  subText: { fontSize: 18, color: '#1e90ff', marginTop: 10 }
});
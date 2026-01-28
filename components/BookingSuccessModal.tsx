import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import {
    Dimensions,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

// If you don't have react-native-animatable, run: npm install react-native-animatable
// OR use standard React Native Animated (I will use standard Animated below to keep it dependency-free for you)

import { Animated } from 'react-native';

const { width, height } = Dimensions.get('window');

interface SuccessProps {
  visible: boolean;
  onClose: () => void;
  teacherName: string;
  time: string;
}

export default function BookingSuccessModal({ visible, onClose, teacherName, time }: SuccessProps) {
  const scaleValue = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(scaleValue, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }).start();
    } else {
      scaleValue.setValue(0);
    }
  }, [visible]);

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <LinearGradient
          colors={['#1e293b', '#0f172a']}
          style={styles.card}
        >
          {/* ANIMATED CHECKMARK */}
          <Animated.View style={[styles.iconCircle, { transform: [{ scale: scaleValue }] }]}>
            <Ionicons name="checkmark" size={50} color="#000" />
          </Animated.View>

          <Text style={styles.title}>Booking Confirmed!</Text>
          <Text style={styles.subtitle}>
            You are scheduled with <Text style={{color: '#22d3ee'}}>{teacherName}</Text> for {time}.
          </Text>

          <TouchableOpacity style={styles.btn} onPress={onClose}>
            <Text style={styles.btnText}>Go to Dashboard</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' },
  card: { width: width * 0.85, padding: 30, borderRadius: 24, alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#22c55e', justifyContent: 'center', alignItems: 'center', marginBottom: 20, shadowColor: '#22c55e', shadowOpacity: 0.5, shadowRadius: 15 },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { color: '#94a3b8', textAlign: 'center', marginBottom: 30, lineHeight: 22 },
  btn: { backgroundColor: '#22d3ee', paddingVertical: 14, paddingHorizontal: 30, borderRadius: 16, width: '100%', alignItems: 'center' },
  btnText: { color: '#0f172a', fontWeight: 'bold', fontSize: 16 },
});
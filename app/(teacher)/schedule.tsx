import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Alert,
    Animated,
    Dimensions,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

// --- TYPES ---
type SlotStatus = 'available' | 'busy' | 'booked';
interface TimeSlot {
  id: number;
  time: string; // "08:00"
  status: SlotStatus;
  studentName?: string; // Only if booked
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
];

export default function TeacherSchedule() {
  const router = useRouter();
  const [selectedDay, setSelectedDay] = useState('Mon');
  
  // MOCK STATE: In production, this would come from your backend/database
  // We use a simple object to store the status of slots for the current selected day
  const [slots, setSlots] = useState<TimeSlot[]>(
    HOURS.map((h, i) => ({
      id: i,
      time: h,
      status: i === 2 ? 'booked' : i === 3 ? 'booked' : 'busy', // Mocking 10am/11am as booked
      studentName: i === 2 ? 'Sarah J.' : i === 3 ? 'Amit K.' : undefined
    }))
  );

  // --- ANIMATION COMPONENT ---
  const SlotBubble = ({ slot, onPress }: { slot: TimeSlot, onPress: () => void }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePress = () => {
      if (slot.status === 'booked') {
        Alert.alert("Booked Session", `You have a class with ${slot.studentName} at ${slot.time}.`);
        return;
      }

      // Trigger Animation
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 0.9, duration: 50, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
      ]).start();

      onPress();
    };

    // STYLING LOGIC
  // We explicitly tell TypeScript: "Trust me, this will always have 2 strings"
let bgColors: [string, string] = ['#1e293b', '#0f172a'];
    let borderColor = '#334155';
    let textColor = '#64748b';

    if (slot.status === 'available') {
      bgColors = ['rgba(34, 211, 238, 0.2)', 'rgba(34, 211, 238, 0.1)']; // Neon Blue
      borderColor = '#22d3ee';
      textColor = '#22d3ee';
    } else if (slot.status === 'booked') {
      bgColors = ['rgba(190, 18, 60, 0.2)', 'rgba(190, 18, 60, 0.1)']; // Red
      borderColor = '#f43f5e';
      textColor = '#f43f5e';
    }

    return (
      <TouchableOpacity activeOpacity={1} onPress={handlePress} style={{ width: '31%', marginBottom: 15 }}>
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <LinearGradient
            colors={bgColors}
            style={[styles.slotCard, { borderColor }]}
          >
            <Text style={[styles.slotTime, { color: textColor }]}>{slot.time}</Text>
            
            {/* STATUS INDICATOR */}
            {slot.status === 'booked' ? (
              <View style={styles.bookedTag}>
                <Ionicons name="person" size={10} color="#fff" />
                <Text style={styles.bookedText} numberOfLines={1}>{slot.studentName}</Text>
              </View>
            ) : (
              <Text style={[styles.statusText, { color: textColor }]}>
                {slot.status === 'available' ? 'OPEN' : 'OFFLINE'}
              </Text>
            )}
          </LinearGradient>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  // --- ACTIONS ---
  const toggleSlot = (id: number) => {
    setSlots(prev => prev.map(slot => {
      if (slot.id === id) {
        // Toggle between Available <-> Busy
        return { ...slot, status: slot.status === 'available' ? 'busy' : 'available' };
      }
      return slot;
    }));
  };

  const mark9to5 = () => {
    setSlots(prev => prev.map(slot => {
      const hour = parseInt(slot.time.split(':')[0]);
      if (slot.status !== 'booked' && hour >= 9 && hour <= 17) {
        return { ...slot, status: 'available' };
      }
      return slot;
    }));
  };

  const clearDay = () => {
    setSlots(prev => prev.map(slot => 
      slot.status === 'booked' ? slot : { ...slot, status: 'busy' }
    ));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Availability</Text>
        </View>
        <TouchableOpacity style={styles.copyBtn} onPress={() => Alert.alert("Success", "Copied slots from last week!")}>
          <Ionicons name="copy-outline" size={16} color="#94a3b8" />
          <Text style={styles.copyText}>Copy Last Week</Text>
        </TouchableOpacity>
      </View>

      {/* DAY SELECTOR */}
      <View style={styles.dayStripWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dayStrip}>
          {DAYS.map((day) => (
            <TouchableOpacity 
              key={day} 
              style={[styles.dayItem, selectedDay === day && styles.dayItemSelected]}
              onPress={() => setSelectedDay(day)}
            >
              <Text style={[styles.dayText, selectedDay === day && styles.dayTextSelected]}>{day}</Text>
              {selectedDay === day && <View style={styles.activeDot} />}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* TIME GRID */}
      <ScrollView contentContainerStyle={styles.gridContainer}>
        <View style={styles.gridInstruction}>
          <Text style={styles.instructionText}>
            Tap to toggle <Text style={{color: '#22d3ee'}}>Available</Text> / <Text style={{color: '#64748b'}}>Offline</Text>
          </Text>
        </View>

        <View style={styles.gridWrapper}>
          {slots.map((slot) => (
            <SlotBubble key={slot.id} slot={slot} onPress={() => toggleSlot(slot.id)} />
          ))}
        </View>
        
        <View style={{height: 100}} /> 
      </ScrollView>

      {/* FOOTER ACTIONS */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.secondaryBtn} onPress={clearDay}>
          <Text style={styles.secondaryBtnText}>Clear Day</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.primaryBtn} onPress={mark9to5}>
          <Text style={styles.primaryBtnText}>Mark 9 AM - 5 PM</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', paddingTop: 10 },
  
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15 },
  backBtn: { marginRight: 15 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  copyBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  copyText: { color: '#94a3b8', fontSize: 12, marginLeft: 4, fontWeight: '600' },

  dayStripWrapper: { height: 60, marginBottom: 10 },
  dayStrip: { paddingHorizontal: 20, gap: 10 },
  dayItem: { width: 50, height: 50, justifyContent: 'center', alignItems: 'center', borderRadius: 14, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  dayItemSelected: { backgroundColor: '#22d3ee', borderColor: '#22d3ee' },
  dayText: { color: '#94a3b8', fontWeight: 'bold' },
  dayTextSelected: { color: '#0f172a' },
  activeDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#0f172a', position: 'absolute', bottom: 6 },

  gridContainer: { paddingHorizontal: 20 },
  gridInstruction: { alignItems: 'center', marginBottom: 20 },
  instructionText: { color: '#94a3b8', fontSize: 12 },
  gridWrapper: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },

  slotCard: { height: 70, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1 },
  slotTime: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  statusText: { fontSize: 10, fontWeight: '600', letterSpacing: 1 },
  
  bookedTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f43f5e', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginTop: 4 },
  bookedText: { color: '#fff', fontSize: 10, fontWeight: 'bold', marginLeft: 3, maxWidth: 60 },

  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', padding: 20, backgroundColor: '#020617', borderTopWidth: 1, borderTopColor: '#334155', gap: 15 },
  secondaryBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, borderWidth: 1, borderColor: '#64748b', alignItems: 'center' },
  secondaryBtnText: { color: '#94a3b8', fontWeight: 'bold' },
  primaryBtn: { flex: 2, paddingVertical: 14, borderRadius: 12, backgroundColor: '#22d3ee', alignItems: 'center' },
  primaryBtnText: { color: '#0f172a', fontWeight: 'bold' },
});
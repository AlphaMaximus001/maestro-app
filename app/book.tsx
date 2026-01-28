import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import BookingSuccessModal from '../components/BookingSuccessModal'; // Ensure this path matches your folder structure

const { width } = Dimensions.get('window');

// --- MOCK DATA ---
const AVAILABLE_SLOTS = [
  { id: 1, time: '09:00', status: 'available' },
  { id: 2, time: '10:00', status: 'booked' }, 
  { id: 3, time: '11:00', status: 'available' },
  { id: 4, time: '12:00', status: 'busy' }, 
  { id: 5, time: '14:00', status: 'available' },
  { id: 6, time: '15:00', status: 'available' },
  { id: 7, time: '16:00', status: 'available' },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function BookingModal() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { name = "Sarah Jenkins", price = "₹600" } = params;

  // Selection State
  const [selectedDay, setSelectedDay] = useState('Mon');
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  
  // Success Modal State
  const [showSuccess, setShowSuccess] = useState(false);

  // 1. Trigger the Success Modal (The "Pay" Action)
  const handleBooking = () => {
    setShowSuccess(true);
  };

  // 2. Handle Navigation after "Go to Dashboard"
  // This sends the data to the Schedule Screen
  const finishBooking = () => {
    setShowSuccess(false);
    
    router.replace({
      pathname: '/(student)/appointments',
      params: { 
        newBooking: 'true',
        teacher: name, 
        subject: 'Advanced Physics', // You can pass this dynamically if available
        time: selectedSlot ? `${selectedDay}, ${AVAILABLE_SLOTS.find(s => s.id === selectedSlot)?.time}` : 'Monday, 14:00',
        status: 'Confirmed'
      }
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Select Session Time</Text>
          <Text style={styles.subtitle}>with {name}</Text>
        </View>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <Ionicons name="close" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* DAY STRIP */}
      <View style={styles.dayStripWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dayStrip}>
          {DAYS.map((day) => (
            <TouchableOpacity 
              key={day} 
              style={[styles.dayItem, selectedDay === day && styles.dayItemSelected]}
              onPress={() => {
                setSelectedDay(day);
                setSelectedSlot(null); // Reset slot on day change
              }}
            >
              <Text style={[styles.dayText, selectedDay === day && styles.dayTextSelected]}>{day}</Text>
              {selectedDay === day && <View style={styles.activeDot} />}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* SLOTS GRID */}
      <ScrollView contentContainerStyle={styles.gridContainer}>
        <Text style={styles.sectionLabel}>Available Slots</Text>
        
        <View style={styles.gridWrapper}>
          {AVAILABLE_SLOTS.map((slot) => {
            const isAvailable = slot.status === 'available';
            const isSelected = selectedSlot === slot.id;

            return (
              <TouchableOpacity 
                key={slot.id} 
                disabled={!isAvailable}
                onPress={() => setSelectedSlot(slot.id)}
                style={[
                  styles.slotCard,
                  !isAvailable && styles.slotDisabled,
                  isSelected && styles.slotSelected
                ]}
              >
                <Text style={[
                  styles.slotTime,
                  !isAvailable && styles.textDisabled,
                  isSelected && styles.textSelected
                ]}>
                  {slot.time}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* CHECKOUT FOOTER */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalPrice}>{price}</Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.payBtn, !selectedSlot && styles.payBtnDisabled]}
          disabled={!selectedSlot}
          onPress={handleBooking}
        >
          <Text style={[styles.payBtnText, !selectedSlot && { color: '#64748b' }]}>
            Confirm & Pay
          </Text>
        </TouchableOpacity>
      </View>

      {/* SUCCESS MODAL COMPONENT */}
      <BookingSuccessModal 
        visible={showSuccess} 
        onClose={finishBooking}
        teacherName={name as string}
        time={`${selectedDay} at ${AVAILABLE_SLOTS.find(s => s.id === selectedSlot)?.time || '14:00'}`}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 20, borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  subtitle: { color: '#94a3b8', fontSize: 14, marginTop: 2 },
  closeBtn: { padding: 8, backgroundColor: '#1e293b', borderRadius: 20 },

  dayStripWrapper: { height: 80, paddingTop: 15 },
  dayStrip: { paddingHorizontal: 20, gap: 10 },
  dayItem: { width: 50, height: 60, justifyContent: 'center', alignItems: 'center', borderRadius: 14, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  dayItemSelected: { backgroundColor: '#22d3ee', borderColor: '#22d3ee' },
  dayText: { color: '#94a3b8', fontWeight: 'bold' },
  dayTextSelected: { color: '#0f172a' },
  activeDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#0f172a', position: 'absolute', bottom: 8 },

  gridContainer: { padding: 20 },
  sectionLabel: { color: '#94a3b8', marginBottom: 15, fontSize: 12, fontWeight: '600', letterSpacing: 1 },
  gridWrapper: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },

  slotCard: { width: '30%', paddingVertical: 12, borderRadius: 12, borderWidth: 1, borderColor: '#334155', alignItems: 'center', backgroundColor: 'transparent' },
  slotDisabled: { opacity: 0.3, borderColor: 'transparent', backgroundColor: '#1e293b' },
  slotSelected: { backgroundColor: '#22d3ee', borderColor: '#22d3ee' },
  slotTime: { color: '#fff', fontWeight: 'bold' },
  textDisabled: { color: '#64748b' },
  textSelected: { color: '#0f172a' },

  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: '#0f172a', borderTopWidth: 1, borderTopColor: '#334155' },
  totalLabel: { color: '#94a3b8', fontSize: 12 },
  totalPrice: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  payBtn: { backgroundColor: '#22d3ee', paddingHorizontal: 30, paddingVertical: 14, borderRadius: 16 },
  payBtnDisabled: { backgroundColor: '#1e293b' },
  payBtnText: { color: '#0f172a', fontWeight: 'bold', fontSize: 16 },
});
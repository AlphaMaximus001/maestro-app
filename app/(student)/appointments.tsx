import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage'; // 1. Import Storage
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

// --- TYPES ---
interface ClassSession {
  id: string;
  teacher: string;
  subject: string;
  date: string;
  time: string;
  status: 'Confirmed' | 'Pending' | 'Completed';
  isLive: boolean; 
}

export default function StudentSchedule() {
  const router = useRouter(); 
  const params = useLocalSearchParams();

  // Initialize with empty array (Data will load from storage)
  const [classes, setClasses] = useState<ClassSession[]>([]);

  // 1. LOAD DATA ON MOUNT
  useEffect(() => {
    const loadBookings = async () => {
      try {
        const storedData = await AsyncStorage.getItem('my_bookings');
        if (storedData) {
          setClasses(JSON.parse(storedData));
        } else {
          // Optional: If no data exists, set your Dummy Data here
          const dummyData: ClassSession[] = [{
            id: '101',
            teacher: 'David Chen',
            subject: 'Guitar: Fingerstyle Basics',
            date: 'Tue',
            time: '16:00',
            status: 'Completed',
            isLive: false
          }];
          setClasses(dummyData);
          // Save dummy data so it persists next time
          await AsyncStorage.setItem('my_bookings', JSON.stringify(dummyData));
        }
      } catch (error) {
        console.error('Failed to load bookings:', error);
      }
    };
    loadBookings();
  }, []);

  // 2. LISTEN FOR NEW BOOKINGS & SAVE
  useEffect(() => {
    if (params.newBooking === 'true') {
      
      const handleNewBooking = async () => {
        try {
          const teacherName = params.teacher as string || 'Unknown Teacher';
          const timeString = params.time as string || 'Mon, 09:00';
          const newId = `booking-${teacherName.replace(/\s/g, '')}-${timeString.replace(/\s/g, '')}`;

          // A. Read Current Storage (Source of Truth)
          const storedData = await AsyncStorage.getItem('my_bookings');
          const currentList: ClassSession[] = storedData ? JSON.parse(storedData) : classes;

          // B. Duplicate Check
          const exists = currentList.find(c => c.id === newId);
          if (exists) {
            // Just clear params and exit if duplicate
             const timer = setTimeout(() => { router.setParams({ newBooking: null }); }, 100);
             return;
          }

          // C. Create New Object
          const newClass: ClassSession = {
            id: newId,
            teacher: teacherName,
            subject: params.subject as string || 'General Session',
            date: timeString.split(',')[0], 
            time: timeString.split(',')[1] || '09:00', 
            status: 'Confirmed',
            isLive: true 
          };

          // D. Append & Save
          const updatedList = [newClass, ...currentList];
          
          await AsyncStorage.setItem('my_bookings', JSON.stringify(updatedList));
          setClasses(updatedList); // Update UI

          // E. Cleanup Params
          const timer = setTimeout(() => {
            router.setParams({ newBooking: null });
          }, 100);

        } catch (error) {
          console.error("Error saving booking:", error);
        }
      };

      handleNewBooking();
    }
  }, [params.newBooking]); 

  // --- DELETE FUNCTION (Optional utility to clear history) ---
  const clearHistory = async () => {
    await AsyncStorage.removeItem('my_bookings');
    setClasses([]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Classes</Text>
        <TouchableOpacity style={styles.historyBtn} onPress={clearHistory}>
          {/* Using Trash icon for Dev convenience to test Empty State */}
          <Ionicons name="trash-outline" size={20} color="#94a3b8" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {classes.length === 0 ? (
          // EMPTY STATE
          <View style={styles.emptyState}>
            <Ionicons name="school-outline" size={60} color="#334155" />
            <Text style={styles.emptyText}>No upcoming classes.</Text>
            <Text style={styles.emptySub}>Find a maestro to start learning!</Text>
          </View>
        ) : (
          // CLASS LIST
          classes.map((item) => (
            <View key={item.id} style={styles.card}>
              
              {/* LEFT: TIME BADGE */}
              <View style={styles.dateBadge}>
                <Text style={styles.dateDay}>{item.date}</Text>
                <Text style={styles.dateTime}>{item.time}</Text>
              </View>

              {/* CENTER: INFO */}
              <View style={styles.infoCol}>
                <Text style={styles.subject}>{item.subject}</Text>
                <Text style={styles.teacher}>with {item.teacher}</Text>
                
                {/* Status Pill */}
                <View style={[
                  styles.statusPill, 
                  item.status === 'Confirmed' ? styles.statusConfirmed : styles.statusCompleted
                ]}>
                  <Text style={[
                    styles.statusText,
                    item.status === 'Confirmed' ? styles.textConfirmed : styles.textCompleted
                  ]}>{item.status}</Text>
                </View>
              </View>

              {/* RIGHT: ACTION BUTTON */}
              <View style={styles.actionCol}>
                {item.isLive ? (
                  <TouchableOpacity 
                    style={styles.joinBtn}
                    onPress={() => Linking.openURL('https://zoom.us')}
                  >
                    <Text style={styles.joinText}>Join</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity style={styles.videoIcon}>
                    <Ionicons name="videocam-off-outline" size={24} color="#64748b" />
                  </TouchableOpacity>
                )}
              </View>

            </View>
          ))
        )}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', paddingTop: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, marginBottom: 10 },
  headerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  historyBtn: { padding: 8, backgroundColor: '#1e293b', borderRadius: 20 },
  
  scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },

  // Empty State
  emptyState: { alignItems: 'center', marginTop: 100, opacity: 0.8 },
  emptyText: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginTop: 15 },
  emptySub: { color: '#64748b', marginTop: 5 },

  // Card Styles
  card: { flexDirection: 'row', backgroundColor: '#1e293b', borderRadius: 16, padding: 15, marginBottom: 15, alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  
  dateBadge: { backgroundColor: '#0f172a', borderRadius: 12, paddingVertical: 10, width: 60, alignItems: 'center', marginRight: 15, borderWidth: 1, borderColor: '#334155' },
  dateDay: { color: '#94a3b8', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' },
  dateTime: { color: '#fff', fontSize: 14, fontWeight: 'bold', marginTop: 2 },

  infoCol: { flex: 1 },
  subject: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  teacher: { color: '#94a3b8', fontSize: 12, marginBottom: 8 },
  
  statusPill: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  statusConfirmed: { backgroundColor: 'rgba(34, 211, 238, 0.1)' },
  statusCompleted: { backgroundColor: 'rgba(148, 163, 184, 0.1)' },
  
  statusText: { fontSize: 10, fontWeight: 'bold' },
  textConfirmed: { color: '#22d3ee' },
  textCompleted: { color: '#94a3b8' },

  actionCol: { marginLeft: 10 },
  joinBtn: { backgroundColor: '#22d3ee', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10, shadowColor: '#22d3ee', shadowOpacity: 0.3, shadowRadius: 8 },
  joinText: { color: '#0f172a', fontWeight: 'bold', fontSize: 14 },
  videoIcon: { padding: 10, backgroundColor: '#0f172a', borderRadius: 12 },
});
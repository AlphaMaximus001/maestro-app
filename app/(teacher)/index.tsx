import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  BackHandler,
  Dimensions,
  Image,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import ClassControlsModal from '../../components/ClassControlsModal';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');

const PulsingBadge = () => {
  const fadeAnim = useRef(new Animated.Value(1)).current; 
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(fadeAnim, { toValue: 0.4, duration: 800, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={[styles.liveBadge, { opacity: fadeAnim }]}>
      <Text style={styles.liveText}>In 10 mins</Text>
    </Animated.View>
  );
};

export default function TeacherDashboard() {
  const router = useRouter();
  
  // 1. Get signOut from the Context
  const { signOut } = useAuth(); 

  const [schedule, setSchedule] = useState([
    { id: 1, time: '14:00', student: 'Sarah Jenkins', topic: 'Calculus II: Limits', status: 'Confirmed', type: 'UNSET', linkOrLoc: '' },
    { id: 2, time: '15:30', student: 'Pravek', topic: 'Guitar: Advanced Theory', status: 'Confirmed', type: 'ONLINE', linkOrLoc: 'https://zoom.us/j/123' },
    { id: 3, time: '17:00', student: 'Amit R.', topic: 'Physics: Kinematics', status: 'Pending', type: 'UNSET', linkOrLoc: '' },
    { id: 4, time: '19:00', student: 'Group Class', topic: 'Live Q&A Session', status: 'Completed', type: 'OFFLINE', linkOrLoc: 'Room 304' },
  ]);

  const [selectedClass, setSelectedClass] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const onBackPress = () => { BackHandler.exitApp(); return true; };
    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, []);

  // 2. LOGOUT HANDLER (Simplified)
  // We just call signOut. The _layout.tsx (Root Layout) will detect the change
  // and destroy this screen automatically.
  const handleLogout = () => {
    console.log("Teacher: Logout Pressed");
    signOut(); 
  };

  const handleUpdateSession = (id: number, value: string, type: 'ONLINE' | 'OFFLINE') => {
    setSchedule(prev => prev.map(item => 
      item.id === id ? { ...item, linkOrLoc: value, type: type } : item
    ));
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false, gestureEnabled: false }} />
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Afternoon,</Text>
          <Text style={styles.teacherName}>Professor Rahul</Text>
        </View>
        
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Image source={{ uri: 'https://i.pravatar.cc/150?img=68' }} style={styles.avatar} />
          
          <TouchableOpacity 
            style={styles.logoutBtn} 
            onPress={handleLogout}
            activeOpacity={0.7}
          >
            <Ionicons name="log-out-outline" size={24} color="#94a3b8" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* HERO CARD */}
        <Text style={styles.sectionTitle}>Up Next</Text>
        <LinearGradient colors={['rgba(30, 41, 59, 0.8)', 'rgba(15, 23, 42, 0.9)']} style={styles.heroCard}>
          <View style={styles.cardHeader}>
            <View style={styles.badgeRow}>
              <PulsingBadge />
              <Text style={styles.heroTime}>14:00 - 15:00</Text>
            </View>
            <TouchableOpacity style={styles.editBtn}>
              <Ionicons name="create-outline" size={20} color="#94a3b8" />
            </TouchableOpacity>
          </View>
          <Text style={styles.heroSubject}>Advanced Physics</Text>
          <Text style={styles.heroStudent}>with Sarah Jenkins</Text>
          <TouchableOpacity style={styles.startClassBtn} onPress={() => Linking.openURL('https://zoom.us')} activeOpacity={0.8}>
            <Ionicons name="videocam" size={20} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.startBtnText}>Start Class</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* SCHEDULE LIST */}
        <Text style={styles.sectionTitle}>Today's Schedule</Text>
        
        <View style={styles.scheduleList}>
          {schedule.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.scheduleItem}
              activeOpacity={0.7}
              onPress={() => {
                setSelectedClass(item);
                setModalVisible(true);
              }}
            >
              <View style={styles.timeColumn}>
                <Text style={styles.timeText}>{item.time}</Text>
                <View style={styles.timeLine} />
              </View>

              <View style={styles.detailsColumn}>
                <Text style={styles.studentName}>{item.student}</Text>
                <Text style={styles.topicText}>{item.topic}</Text>
                
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                  {item.type === 'ONLINE' && (
                    <>
                      <Ionicons name="videocam" size={12} color="#22c55e" />
                      <Text style={{ color: '#22c55e', fontSize: 10, marginLeft: 4 }}>Online Class</Text>
                    </>
                  )}
                  {item.type === 'OFFLINE' && (
                    <>
                      <Ionicons name="location" size={12} color="#f472b6" />
                      <Text style={{ color: '#f472b6', fontSize: 10, marginLeft: 4 }}>{item.linkOrLoc}</Text>
                    </>
                  )}
                  {item.type === 'UNSET' && (
                    <>
                      <Ionicons name="alert-circle" size={12} color="#fbbf24" />
                      <Text style={{ color: '#fbbf24', fontSize: 10, marginLeft: 4 }}>Set Location</Text>
                    </>
                  )}
                </View>
              </View>

              <View style={[
                styles.statusBadge,
                item.status === 'Completed' ? styles.statusDone : styles.statusActive
              ]}>
                <Text style={[
                  styles.statusText,
                  item.status === 'Completed' ? styles.textDone : styles.textActive
                ]}>
                  {item.status}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={24} color="#22d3ee" />
          <Text style={[styles.navLabel, { color: '#22d3ee' }]}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/(teacher)/schedule')}>
          <Ionicons name="calendar-outline" size={24} color="#94a3b8" />
          <Text style={styles.navLabel}>Calendar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="folder-open-outline" size={24} color="#94a3b8" />
          <Text style={styles.navLabel}>Library</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="chatbubble-outline" size={24} color="#94a3b8" />
          <Text style={styles.navLabel}>Chat</Text>
        </TouchableOpacity>
      </View>

      <ClassControlsModal 
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        data={selectedClass}
        onUpdate={handleUpdateSession}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', paddingTop: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, marginBottom: 20 },
  greeting: { color: '#94a3b8', fontSize: 14 },
  teacherName: { color: '#f8fafc', fontSize: 22, fontWeight: 'bold' },
  avatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: '#334155' },
  logoutBtn: { padding: 8, backgroundColor: '#1e293b', borderRadius: 20, borderWidth: 1, borderColor: '#334155' },
  scrollContent: { paddingBottom: 80 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginLeft: 20, marginBottom: 15 },
  heroCard: { marginHorizontal: 20, marginBottom: 30, borderRadius: 24, padding: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 },
  badgeRow: { flexDirection: 'row', alignItems: 'center' },
  liveBadge: { backgroundColor: '#22c55e', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginRight: 10 },
  liveText: { color: '#000', fontSize: 10, fontWeight: 'bold' },
  heroTime: { color: '#cbd5e1', fontSize: 14, fontWeight: '500' },
  editBtn: { padding: 5 },
  heroSubject: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  heroStudent: { color: '#94a3b8', fontSize: 16, marginBottom: 20 },
  startClassBtn: { backgroundColor: '#06b6d4', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 14, borderRadius: 16, shadowColor: '#06b6d4', shadowOpacity: 0.4, shadowRadius: 10 },
  startBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  scheduleList: { paddingHorizontal: 20 },
  scheduleItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', padding: 16, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  timeColumn: { alignItems: 'center', marginRight: 15, width: 50 },
  timeText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  timeLine: { width: 2, height: 20, backgroundColor: '#334155', marginTop: 4 },
  detailsColumn: { flex: 1 },
  studentName: { color: '#fff', fontSize: 16, fontWeight: '600' },
  topicText: { color: '#94a3b8', fontSize: 12, marginTop: 2 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  statusActive: { backgroundColor: 'rgba(34, 211, 238, 0.1)' },
  statusDone: { backgroundColor: 'rgba(148, 163, 184, 0.1)' },
  statusText: { fontSize: 10, fontWeight: 'bold' },
  textActive: { color: '#22d3ee' },
  textDone: { color: '#94a3b8' },
  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 70, backgroundColor: '#020617', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#334155', paddingBottom: 10 },
  navItem: { alignItems: 'center' },
  navLabel: { fontSize: 10, fontWeight: '600', marginTop: 4, color: '#94a3b8' },
});
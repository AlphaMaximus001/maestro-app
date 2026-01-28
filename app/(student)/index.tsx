import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');

const TEACHERS = [
  { id: 1, name: 'Sarah Jenkins', subject: 'Physics', topic: 'Thermodynamics', price: '₹600', rating: 4.9, reviews: 128, image: 'https://img.freepik.com/free-photo/young-woman-teaching-english-lessons-home_23-2149019706.jpg', bio: 'PhD scholar in Thermodynamics.' },
  { id: 2, name: 'David Chen', subject: 'Guitar', topic: 'Fingerstyle Basics', price: '₹800', rating: 5.0, reviews: 84, image: 'https://img.freepik.com/free-photo/medium-shot-man-playing-guitar_23-2150344557.jpg', bio: 'Professional guitarist.' },
  { id: 3, name: 'Priya Verma', subject: 'Math', topic: 'Calculus II', price: '₹500', rating: 4.8, reviews: 210, image: 'https://img.freepik.com/free-photo/front-view-young-female-student-red-shirt-holding-copybooks-files-blue-wall_140725-42998.jpg', bio: 'Math doesn’t have to be scary.' },
];

export default function StudentHome() {
  const router = useRouter();
  const { user, signOut } = useAuth(); 
  const params = useLocalSearchParams();
  const [hasActiveSession, setHasActiveSession] = useState(false);

  useEffect(() => {
    if (params.newBooking === 'true') {
      setHasActiveSession(true);
    }
  }, [params]);

  // --- FORCE LOGOUT ---
  const handleLogout = () => {
    // 1. Confirm Click
    console.log("Student: Logout Clicked");
    
    // 2. Clear State
    signOut(); 
    
    // 3. Nuke Navigation
    if (router.canDismiss()) {
      router.dismissAll();
    }
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image source={{ uri: 'https://i.pravatar.cc/150?img=12' }} style={styles.avatar} />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.userName}>{user?.name || "Pravek"}</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <TouchableOpacity style={styles.instantHelpBtn}>
            <Ionicons name="flash" size={16} color="#fff" style={{ marginRight: 4 }} />
            <Text style={styles.instantHelpText}>HELP</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="#94a3b8" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <LinearGradient
          colors={hasActiveSession ? ['#0f766e', '#0f172a'] : ['#1e293b', '#0f172a']} 
          style={styles.upcomingCard}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
            <Text style={styles.cardLabel}>{hasActiveSession ? 'CONFIRMED SESSION' : 'UPCOMING SESSION'}</Text>
            <View style={[styles.timeBadge, hasActiveSession && { backgroundColor: '#22d3ee' }]}>
              <Text style={styles.timeText}>{hasActiveSession ? 'Mon, 14:00' : 'No Sessions'}</Text>
            </View>
          </View>
          <Text style={styles.sessionTitle}>{hasActiveSession ? `${params.subject || 'Session'} with ${params.teacher}` : 'Find a Maestro to start'}</Text>
          <Text style={styles.sessionSub}>{hasActiveSession ? 'Click to join waiting room' : 'Browse categories below'}</Text>
          <TouchableOpacity style={[styles.enterBtn, !hasActiveSession && { backgroundColor: '#334155' }]} disabled={!hasActiveSession}>
            <Text style={styles.enterBtnText}>{hasActiveSession ? 'Enter Waiting Room' : 'Book a Session'}</Text>
          </TouchableOpacity>
        </LinearGradient>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#64748b" />
          <TextInput placeholder="Search subjects..." placeholderTextColor="#64748b" style={styles.searchInput} />
        </View>
        
        <Text style={styles.sectionTitle}>Top Rated Maestros</Text>
        
        {TEACHERS.map((teacher) => (
          <View key={teacher.id} style={styles.teacherCard}>
            <Image source={{ uri: teacher.image }} style={styles.cardImage} />
            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.cardOverlay} />
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={12} color="#fff" />
              <Text style={styles.ratingVal}>{teacher.rating}</Text>
            </View>
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.tName}>{teacher.name}</Text>
                <Text style={styles.tSubject}>{teacher.subject}</Text>
              </View>
              <View style={styles.cardFooter}>
                <Text style={styles.tPrice}>{teacher.price}<Text style={styles.perHr}>/hr</Text></Text>
                <TouchableOpacity 
                  style={styles.rentBtn}
                  onPress={() => router.push({
                    pathname: '/(student)/teacher/[id]',
                    params: { ...teacher }
                  })}
                >
                  <Text style={styles.rentBtnText}>Rent</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', paddingTop: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  avatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: '#334155' },
  welcomeText: { color: '#94a3b8', fontSize: 12 },
  userName: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  instantHelpBtn: { backgroundColor: '#be123c', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#fb7185' },
  instantHelpText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  logoutBtn: { padding: 8, backgroundColor: '#1e293b', borderRadius: 20, borderWidth: 1, borderColor: '#334155' },
  upcomingCard: { marginHorizontal: 20, padding: 20, borderRadius: 24, borderWidth: 1, borderColor: '#334155', marginBottom: 25 },
  cardLabel: { color: '#64748b', fontSize: 12, letterSpacing: 1, fontWeight: '600' },
  timeBadge: { backgroundColor: '#22c55e', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  timeText: { color: '#000', fontSize: 10, fontWeight: 'bold' },
  sessionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginTop: 5 },
  sessionSub: { color: '#94a3b8', marginBottom: 15 },
  enterBtn: { backgroundColor: '#0891b2', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  enterBtnText: { color: '#fff', fontWeight: 'bold' },
  searchBar: { marginHorizontal: 20, backgroundColor: '#1e293b', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, height: 50, borderRadius: 16, marginBottom: 25, borderWidth: 1, borderColor: '#334155' },
  searchInput: { flex: 1, marginLeft: 10, color: '#fff' },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginLeft: 20, marginBottom: 15 },
  teacherCard: { marginHorizontal: 20, height: 200, borderRadius: 24, marginBottom: 20, overflow: 'hidden', position: 'relative', backgroundColor: '#1e293b' },
  cardImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  cardOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 120 },
  ratingBadge: { position: 'absolute', top: 15, right: 15, backgroundColor: 'rgba(0,0,0,0.6)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  ratingVal: { color: '#fff', fontSize: 10, fontWeight: 'bold', marginLeft: 4 },
  cardContent: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 15 },
  tName: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  tSubject: { color: '#22d3ee', fontSize: 12, fontWeight: 'bold' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  tPrice: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  perHr: { color: '#94a3b8', fontSize: 12, fontWeight: 'normal' },
  rentBtn: { backgroundColor: '#22d3ee', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 12 },
  rentBtnText: { color: '#0f172a', fontWeight: 'bold', fontSize: 12 },
});
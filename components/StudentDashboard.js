import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router'; // Import Router
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput, TouchableOpacity,
  View
} from 'react-native';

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
      <Text style={styles.liveText}>In 15m</Text>
    </Animated.View>
  );
};

export default function StudentDashboard() {
  const router = useRouter(); // Initialize Navigation

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* 1. HEADER - Now with clickable Profile */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.userInfo} 
          onPress={() => router.push('/profile')} // Navigate to Profile
          activeOpacity={0.7}
        >
           <Image 
             source={{ uri: 'https://i.pravatar.cc/150?img=11' }} 
             style={styles.avatar} 
           />
           <View>
             <Text style={styles.welcomeText}>Welcome back,</Text>
             <Text style={styles.userText}>Pravek</Text>
           </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.panicButton}>
          <Ionicons name="flash" size={16} color="#fff" />
          <Text style={styles.panicText}>INSTANT HELP</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* HERO CARD */}
        <LinearGradient
          colors={['#1e293b', '#0f172a']} 
          style={styles.heroCard}
        >
          <View style={styles.heroHeader}>
            <Text style={styles.heroTitle}>Upcoming Session</Text>
            <PulsingBadge />
          </View>
          
          <View style={styles.sessionInfo}>
            <Text style={styles.sessionSubject}>Advanced Physics: Thermodynamics</Text>
            <Text style={styles.sessionTutor}>with Dr. Aruna</Text>
          </View>

          <TouchableOpacity style={styles.joinButton}>
            <Text style={styles.joinButtonText}>Enter Waiting Room</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* SEARCH & FILTERS */}
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#94a3b8" />
            <TextInput 
              placeholder="Search subjects, topics..." 
              placeholderTextColor="#64748b"
              style={styles.searchInput}
            />
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
            {['Rating 4.5+', 'Under ₹500', 'Available Now', 'Python'].map((filter, index) => (
              <TouchableOpacity key={index} style={styles.filterChip}>
                <Text style={styles.chipText}>{filter}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* CATEGORIES */}
        <Text style={styles.sectionTitle}>Browse Areas</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {[
            { name: 'Code', icon: 'code-slash' },
            { name: 'Math', icon: 'calculator' },
            { name: 'Music', icon: 'musical-notes' },
            { name: 'Physics', icon: 'flask' },
          ].map((cat, index) => (
            <TouchableOpacity key={index} style={styles.categoryItem}>
              <View style={styles.categoryGlassCircle}>
                <Ionicons name={cat.icon} size={24} color="#22d3ee" />
              </View>
              <Text style={styles.categoryText}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* TEACHER MARKETPLACE */}
        <Text style={styles.sectionTitle}>Top Rated Maestros</Text>
        <View style={styles.gridContainer}>
          {[1, 2, 3, 4].map((item, index) => (
            <View key={index} style={styles.teacherCard}>
              <Image 
                source={{ uri: `https://i.pravatar.cc/150?img=${20 + index}` }} 
                style={styles.teacherImage} 
              />
              <View style={styles.ratingBadge}>
                <Ionicons name="star" size={10} color="#fff" />
                <Text style={styles.ratingText}>4.9</Text>
              </View>

              <View style={styles.teacherInfo}>
                <Text style={styles.teacherName}>Sarah Jenkins</Text>
                <Text style={styles.availabilityText}>🟢 Online Now</Text>
                
                <View style={styles.cardFooter}>
                  <Text style={styles.priceText}>₹600<Text style={styles.perHr}>/hr</Text></Text>
                  <TouchableOpacity style={styles.rentButtonPrimary}>
                    <Text style={styles.rentButtonTextPrimary}>Rent</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} /> 
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', paddingTop: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20, paddingTop: 10 },
  userInfo: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#334155' },
  welcomeText: { color: '#94a3b8', fontSize: 12 },
  userText: { color: '#f8fafc', fontSize: 16, fontWeight: 'bold' },
  panicButton: { backgroundColor: 'rgba(225, 29, 72, 0.2)', borderColor: '#e11d48', borderWidth: 1, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, flexDirection: 'row', alignItems: 'center' },
  panicText: { color: '#fff', fontSize: 10, fontWeight: '900', marginLeft: 4 },
  scrollContent: { paddingBottom: 40 },
  heroCard: { marginHorizontal: 20, borderRadius: 24, padding: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', marginBottom: 25 },
  heroHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  heroTitle: { color: '#94a3b8', fontSize: 14, textTransform: 'uppercase', letterSpacing: 1 },
  liveBadge: { backgroundColor: '#22c55e', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  liveText: { color: '#000', fontSize: 10, fontWeight: 'bold' },
  sessionInfo: { marginBottom: 20 },
  sessionSubject: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  sessionTutor: { color: '#cbd5e1', fontSize: 14 },
  joinButton: { backgroundColor: '#0891b2', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  joinButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  searchSection: { paddingHorizontal: 20, marginBottom: 25 },
  searchBar: { flexDirection: 'row', backgroundColor: '#1e293b', padding: 12, borderRadius: 16, alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: '#334155' },
  searchInput: { marginLeft: 10, color: '#fff', flex: 1, fontSize: 16 },
  chipScroll: { flexDirection: 'row' },
  filterChip: { backgroundColor: 'rgba(255,255,255,0.05)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#334155' },
  chipText: { color: '#cbd5e1', fontSize: 12 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginLeft: 20, marginBottom: 15 },
  categoryScroll: { paddingLeft: 20, marginBottom: 30 },
  categoryItem: { marginRight: 20, alignItems: 'center' },
  categoryGlassCircle: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 8, borderWidth: 1, borderColor: 'rgba(34, 211, 238, 0.5)', backgroundColor: 'rgba(255, 255, 255, 0.05)' },
  categoryText: { color: '#94a3b8', fontSize: 12 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 20 },
  teacherCard: { width: (width - 50) / 2, backgroundColor: '#1e293b', borderRadius: 20, marginBottom: 15, overflow: 'hidden', borderWidth: 1, borderColor: '#334155' },
  teacherImage: { width: '100%', height: 100 },
  ratingBadge: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.6)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  ratingText: { color: '#fff', fontSize: 10, marginLeft: 2, fontWeight: 'bold' },
  teacherInfo: { padding: 12 },
  teacherName: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  availabilityText: { color: '#4ade80', fontSize: 10, marginTop: 2, marginBottom: 8, fontWeight: '600' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  perHr: { color: '#64748b', fontSize: 10, fontWeight: 'normal' },
  rentButtonPrimary: { backgroundColor: '#06b6d4', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, shadowColor: '#06b6d4', shadowOpacity: 0.4, shadowRadius: 5, elevation: 5 },
  rentButtonTextPrimary: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
});
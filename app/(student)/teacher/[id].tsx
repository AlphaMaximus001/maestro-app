import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    Image,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function TeacherProfile() {
  const router = useRouter();
  
  // --- RECEIVE DYNAMIC DATA ---
  const params = useLocalSearchParams();
  
  // Construct the teacher object from params (or fallback to defaults if direct access)
  const teacher = {
    name: params.name || "Sarah Jenkins",
    subject: params.subject || "Physics",
    price: params.price || "₹600",
    rating: params.rating || "4.9",
    reviews: params.reviews || "128",
    image: params.image as string || "https://img.freepik.com/free-photo/young-woman-teaching-english-lessons-home_23-2149019706.jpg",
    bio: params.bio || "PhD scholar in Thermodynamics. I focus on visualizing complex concepts rather than rote memorization.",
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* VIDEO HEADER */}
        <View style={styles.videoContainer}>
          <Image source={{ uri: teacher.image }} style={styles.videoThumbnail} />
          
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <View style={styles.playButtonWrapper}>
            <View style={styles.playButton}>
              <Ionicons name="play" size={30} color="#fff" style={{ marginLeft: 4 }} />
            </View>
            <Text style={styles.previewText}>Watch Demo Lesson</Text>
          </View>
          
          <LinearGradient colors={['transparent', '#020617']} style={styles.videoGradient} />
        </View>

        {/* DETAILS */}
        <View style={styles.contentContainer}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.name}>{teacher.name}</Text>
              <Text style={styles.subject}>{teacher.subject}</Text>
            </View>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={16} color="#fbbf24" />
              <Text style={styles.ratingText}>{teacher.rating} ({teacher.reviews})</Text>
            </View>
          </View>

          {/* About */}
          <Text style={styles.sectionTitle}>About the Maestro</Text>
          <Text style={styles.bioText}>{teacher.bio}</Text>

          {/* Reviews (Static for now) */}
          <View style={styles.reviewHeader}>
            <Text style={styles.sectionTitle}>Student Reviews</Text>
            <TouchableOpacity><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
          </View>
          <View style={styles.reviewCard}>
            <View style={styles.reviewTop}>
              <Text style={styles.reviewUser}>Amit K.</Text>
              <View style={{ flexDirection: 'row' }}>
                {[...Array(5)].map((_, i) => <Ionicons key={i} name="star" size={12} color="#fbbf24" />)}
              </View>
            </View>
            <Text style={styles.reviewComment}>Best teacher I've ever had. Concepts finally make sense.</Text>
          </View>
        </View>

      </ScrollView>

      {/* STICKY FOOTER */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.priceLabel}>Hourly Rate</Text>
          <Text style={styles.price}>{teacher.price}<Text style={styles.perHour}>/hr</Text></Text>
        </View>
        
        <TouchableOpacity 
          style={styles.bookBtn} 
          activeOpacity={0.8}
          // --- PASS DYNAMIC DATA TO BOOKING MODAL ---
          onPress={() => router.push({
            pathname: '/book',
            params: { 
              name: teacher.name,
              price: teacher.price
            }
          })}
        >
          <Text style={styles.bookBtnText}>Book Now</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  videoContainer: { height: 300, width: width, position: 'relative' },
  videoThumbnail: { width: '100%', height: '100%', resizeMode: 'cover' },
  backBtn: { position: 'absolute', top: 50, left: 20, backgroundColor: 'rgba(0,0,0,0.5)', padding: 8, borderRadius: 20, zIndex: 10 },
  playButtonWrapper: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center', zIndex: 2 },
  playButton: { width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(34, 211, 238, 0.9)', justifyContent: 'center', alignItems: 'center', marginBottom: 10, borderWidth: 4, borderColor: 'rgba(34, 211, 238, 0.3)' },
  previewText: { color: '#fff', fontWeight: 'bold', fontSize: 14, textShadowColor: 'rgba(0,0,0,0.7)', textShadowOffset: {width: 0, height: 1}, textShadowRadius: 4 },
  videoGradient: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 100 },
  contentContainer: { paddingHorizontal: 20, marginTop: -20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 },
  name: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  subject: { color: '#94a3b8', fontSize: 16 },
  ratingBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  ratingText: { color: '#fbbf24', marginLeft: 4, fontWeight: 'bold' },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  bioText: { color: '#cbd5e1', lineHeight: 22, marginBottom: 30 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  seeAllText: { color: '#22d3ee', fontSize: 12 },
  reviewCard: { backgroundColor: '#1e293b', padding: 15, borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#334155' },
  reviewTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  reviewUser: { color: '#fff', fontWeight: '600' },
  reviewComment: { color: '#94a3b8', fontSize: 13, lineHeight: 18 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#0f172a', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 20, paddingBottom: Platform.OS === 'ios' ? 35 : 20, borderTopWidth: 1, borderTopColor: '#334155' },
  priceLabel: { color: '#94a3b8', fontSize: 12 },
  price: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  perHour: { fontSize: 14, color: '#94a3b8', fontWeight: 'normal' },
  bookBtn: { backgroundColor: '#22d3ee', paddingHorizontal: 30, paddingVertical: 14, borderRadius: 16 },
  bookBtnText: { color: '#0f172a', fontWeight: 'bold', fontSize: 16 },
});
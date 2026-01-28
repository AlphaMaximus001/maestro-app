import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import {
    Dimensions, KeyboardAvoidingView,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

interface ClassData {
  id: number;
  student: string;
  time: string;
  linkOrLoc?: string; // Existing value
}

interface ControlsProps {
  visible: boolean;
  onClose: () => void;
  data: ClassData | null;
  onUpdate: (id: number, value: string, type: 'ONLINE' | 'OFFLINE') => void;
}

export default function ClassControlsModal({ visible, onClose, data, onUpdate }: ControlsProps) {
  const [inputValue, setInputValue] = useState('');

  // Pre-fill the input if data exists
  useEffect(() => {
    if (data?.linkOrLoc) {
      setInputValue(data.linkOrLoc);
    } else {
      setInputValue('');
    }
  }, [data]);

  const handleSave = () => {
    if (!data) return;

    // --- SMART LOGIC ---
    const lower = inputValue.toLowerCase().trim();
    const isUrl = lower.startsWith('http') || lower.startsWith('www') || lower.includes('.com') || lower.includes('zoom.us');
    const type = isUrl ? 'ONLINE' : 'OFFLINE';
    
    onUpdate(data.id, inputValue, type);
    onClose();
  };

  if (!data) return null;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />
        
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.title}>Class Settings</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.avatarPlaceholder}>
               <Text style={styles.avatarText}>{data.student.charAt(0)}</Text>
            </View>
            <View>
              <Text style={styles.studentName}>{data.student}</Text>
              <Text style={styles.timeText}>Scheduled for {data.time}</Text>
            </View>
          </View>

          <Text style={styles.label}>Meeting Link or Location</Text>
          <TextInput 
            style={styles.input}
            placeholder="Paste Zoom link or type 'Room 304'..."
            placeholderTextColor="#64748b"
            value={inputValue}
            onChangeText={setInputValue}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <LinearGradient
              colors={['#22d3ee', '#0891b2']}
              style={styles.gradient}
            >
              <Text style={styles.saveText}>Update Session</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)' },
  modalContent: { backgroundColor: '#1e293b', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40 },
  
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  closeBtn: { padding: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20 },

  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 25, backgroundColor: '#0f172a', padding: 12, borderRadius: 16, borderWidth: 1, borderColor: '#334155' },
  avatarPlaceholder: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#334155', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  studentName: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  timeText: { color: '#94a3b8', fontSize: 12 },

  label: { color: '#cbd5e1', marginBottom: 10, fontWeight: '600', marginLeft: 4 },
  input: { backgroundColor: '#0f172a', color: '#fff', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#334155', fontSize: 16, marginBottom: 25 },
  
  saveBtn: { borderRadius: 16, overflow: 'hidden' },
  gradient: { paddingVertical: 16, alignItems: 'center' },
  saveText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
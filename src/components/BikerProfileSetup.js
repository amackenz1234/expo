import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { ArrowLeft, User } from 'lucide-react-native';
import { COLORS, globalStyles } from '../theme';

export default function BikerProfileSetup({ onFinish, onCancel }) {
  const [name, setName] = useState('');
  const [bikeType, setBikeType] = useState('');
  
  return (
    <KeyboardAvoidingView 
      style={globalStyles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onCancel} style={styles.backBtn}>
          <ArrowLeft color={COLORS.textMain} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Biker Profile</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 30 }}>
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
          <View style={styles.avatarPlaceholder}>
             <User color={COLORS.textMain} size={48} />
             <View style={styles.verifiedBadge}>
                <Text style={{color: '#fff', fontSize: 10, fontWeight: 'bold'}}>✓ VERIFIED</Text>
             </View>
          </View>
          <Text style={[globalStyles.h1, { fontSize: 24, marginTop: 15 }]}>Set Up Your Profile</Text>
          <Text style={[globalStyles.p, { textAlign: 'center' }]}>Riders will see this info when they book a ride with you.</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g. Alex Johnson" 
            placeholderTextColor={COLORS.textMuted}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Vehicle Type</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g. Super73 Electric Bike" 
            placeholderTextColor={COLORS.textMuted}
            value={bikeType}
            onChangeText={setBikeType}
          />
        </View>

         <View style={styles.inputGroup}>
          <Text style={styles.label}>Bike Color</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g. Matte Black" 
            placeholderTextColor={COLORS.textMuted}
          />
        </View>

        <TouchableOpacity 
          style={[globalStyles.btnPrimary, { marginTop: 30, opacity: (name && bikeType) ? 1 : 0.5 }]} 
          onPress={onFinish}
          disabled={!name || !bikeType}
        >
          <Text style={globalStyles.btnPrimaryText}>Save & Enter Dashboard</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    backgroundColor: COLORS.bgDark,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backBtn: {
    padding: 8,
    backgroundColor: COLORS.glassBg,
    borderRadius: 20,
  },
  avatarPlaceholder: {
    width: 100, height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.glassBg,
    borderWidth: 2,
    borderColor: COLORS.primaryAccent,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -10,
    backgroundColor: COLORS.primaryAccent,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.bgDark,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: COLORS.textMain,
    marginBottom: 8,
    fontWeight: '600',
    fontSize: 14,
  },
  input: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderWidth: 1,
    borderColor: COLORS.borderColor,
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 16,
  }
});

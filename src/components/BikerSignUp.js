import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { ArrowLeft, Navigation } from 'lucide-react-native';
import { COLORS, globalStyles } from '../theme';

export default function BikerSignUp({ onFinish, onCancel }) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  
  // Basic validation length check
  const isFormValid = email.length > 3 && phone.length > 5 && password.length > 5;

  return (
    <KeyboardAvoidingView 
      style={globalStyles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onCancel} style={styles.backBtn}>
          <ArrowLeft color={COLORS.textMain} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Account</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 30 }}>
        <View style={{ alignItems: 'center', marginBottom: 40, marginTop: 10 }}>
          <View style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: 20, borderRadius: 50, marginBottom: 20 }}>
            <Navigation color={COLORS.primaryAccent} size={48} />
          </View>
          <Text style={[globalStyles.h1, { fontSize: 24, textAlign: 'center' }]}>Become a Biker</Text>
          <Text style={[globalStyles.p, { textAlign: 'center' }]}>Sign up to start sharing your bike and earning on the Pedal platform.</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g. alex@example.com" 
            placeholderTextColor={COLORS.textMuted}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g. (555) 123-4567" 
            placeholderTextColor={COLORS.textMuted}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

         <View style={styles.inputGroup}>
          <Text style={styles.label}>Create Password</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Must be at least 6 characters" 
            placeholderTextColor={COLORS.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity 
          style={[globalStyles.btnPrimary, { marginTop: 30, opacity: isFormValid ? 1 : 0.5 }]} 
          onPress={onFinish}
          disabled={!isFormValid}
        >
          <Text style={globalStyles.btnPrimaryText}>Agree & Proceed</Text>
        </TouchableOpacity>
        
        <Text style={{ textAlign: 'center', color: COLORS.textMuted, marginTop: 20, fontSize: 12 }}>
          By establishing an account, you agree to our Terms of Service. In the next step, we will verify your Identity instantly.
        </Text>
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
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 16,
  }
});

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Camera, IdCard, CheckCircle2, ArrowLeft } from 'lucide-react-native';
import { COLORS, globalStyles } from '../theme';

export default function BikerVerification({ onFinish, onCancel }) {
  const [step, setStep] = useState(1); // 1 = ID, 2 = Selfie, 3 = Verifying, 4 = Success
  
  const handleUploadId = () => {
    // Simulate ID upload
    setTimeout(() => {
      setStep(2);
    }, 600);
  };

  const handleSelfie = () => {
    // Simulate selfie capture
    setTimeout(() => {
      setStep(3);
      // Simulate backend verification
      setTimeout(() => {
        setStep(4);
      }, 2000);
    }, 600);
  };

  return (
    <View style={globalStyles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onCancel} style={styles.backBtn}>
          <ArrowLeft color={COLORS.textMain} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Verification</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={{ flex: 1, padding: 30, justifyContent: 'center', alignItems: 'center' }}>
        
        {step === 1 && (
          <View style={styles.content}>
            <View style={styles.iconCircle}>
              <IdCard color={COLORS.primaryAccent} size={64} />
            </View>
            <Text style={[globalStyles.h1, { textAlign: 'center' }]}>Government ID</Text>
            <Text style={[globalStyles.p, { textAlign: 'center', marginBottom: 40 }]}>
              Please upload a clear picture of your Driver's License, Passport, or State ID.
            </Text>
            
            <TouchableOpacity style={globalStyles.btnPrimary} onPress={handleUploadId}>
              <Text style={globalStyles.btnPrimaryText}>Scan ID Document</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 2 && (
          <View style={styles.content}>
            <View style={styles.iconCircle}>
              <Camera color={COLORS.primaryAccent} size={64} />
            </View>
            <Text style={[globalStyles.h1, { textAlign: 'center' }]}>Take a Selfie</Text>
            <Text style={[globalStyles.p, { textAlign: 'center', marginBottom: 40 }]}>
              We need a quick photo of you to match your Government ID and keep our community safe.
            </Text>
            
            <TouchableOpacity style={globalStyles.btnPrimary} onPress={handleSelfie}>
              <Text style={globalStyles.btnPrimaryText}>Open Camera</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 3 && (
          <View style={styles.content}>
            <ActivityIndicator size="large" color={COLORS.primaryAccent} style={{ marginBottom: 30 }} />
            <Text style={[globalStyles.h1, { textAlign: 'center' }]}>Verifying Identity...</Text>
            <Text style={[globalStyles.p, { textAlign: 'center' }]}>
              Our secure automated system is confirming your documents. This will only take a moment.
            </Text>
          </View>
        )}

        {step === 4 && (
          <View style={styles.content}>
            <View style={[styles.iconCircle, { backgroundColor: 'rgba(16, 185, 129, 0.2)' }]}>
              <CheckCircle2 color={COLORS.primaryAccent} size={72} />
            </View>
            <Text style={[globalStyles.h1, { textAlign: 'center' }]}>Identity Verified</Text>
            <Text style={[globalStyles.p, { textAlign: 'center', marginBottom: 40 }]}>
              Success! You meet our safety requirements. Let's finish setting up your profile now.
            </Text>
            
            <TouchableOpacity style={globalStyles.btnPrimary} onPress={onFinish}>
              <Text style={globalStyles.btnPrimaryText}>Complete Profile Setup</Text>
            </TouchableOpacity>
          </View>
        )}

      </View>
    </View>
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
  content: {
    alignItems: 'center',
    width: '100%',
  },
  iconCircle: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 40,
    borderRadius: 100,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  }
});

import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import { X, User as UserIcon, Bell, Shield, ChevronRight } from 'lucide-react-native';
import { COLORS, globalStyles } from '../theme';
import SubscriptionModal from './SubscriptionModal';

export default function SettingsModal({ visible, onClose }) {
  const [showPlans, setShowPlans] = useState(false);

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <X color={COLORS.textMain} size={24} />
          </TouchableOpacity>
          
          <Text style={[globalStyles.h1, { marginBottom: 30 }]}>Settings</Text>

          {/* Upgrade Banner */}
          <TouchableOpacity 
            style={[globalStyles.glassPanel, styles.upgradeBanner]}
            onPress={() => setShowPlans(true)}
          >
            <View>
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Upgrade to Pro ✨</Text>
              <Text style={{ color: COLORS.textMuted, marginTop: 4 }}>Get 30 mins free daily</Text>
            </View>
            <ChevronRight color={COLORS.primaryAccent} size={24} />
          </TouchableOpacity>

          {/* Dummy settings */}
          <View style={styles.settingItem}>
            <UserIcon color={COLORS.textMuted} size={24} />
            <Text style={styles.settingText}>Account Profile</Text>
          </View>
          <View style={styles.settingItem}>
            <Bell color={COLORS.textMuted} size={24} />
            <Text style={styles.settingText}>Notifications</Text>
          </View>
          <View style={styles.settingItem}>
            <Shield color={COLORS.textMuted} size={24} />
            <Text style={styles.settingText}>Privacy & Security</Text>
          </View>
        </View>
      </View>

      <SubscriptionModal 
        visible={showPlans} 
        onClose={() => setShowPlans(false)} 
      />
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: COLORS.bgDark,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    height: '92%',
  },
  closeBtn: {
    alignSelf: 'flex-end',
    padding: 8,
    backgroundColor: COLORS.glassBg,
    borderRadius: 20,
    marginBottom: -20,
    zIndex: 10,
  },
  upgradeBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderColor: COLORS.primaryAccent,
    borderWidth: 1,
    backgroundColor: 'rgba(16, 185, 129, 0.05)',
    marginBottom: 30,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderColor,
  },
  settingText: {
    color: COLORS.textMain,
    fontSize: 16,
    marginLeft: 16,
    fontWeight: '500',
  }
});

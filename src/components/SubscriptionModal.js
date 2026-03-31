import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { X, Star, CheckCircle } from 'lucide-react-native';
import { COLORS, globalStyles } from '../theme';

export default function SubscriptionModal({ visible, onClose }) {
  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <X color={COLORS.textMain} size={24} />
          </TouchableOpacity>
          
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={[globalStyles.h1, { marginTop: 10, textAlign: 'center' }]}>Choose a Plan</Text>
            <Text style={[globalStyles.p, { textAlign: 'center', marginBottom: 30 }]}>Get the most out of Pedal.</Text>

            {/* Free Tier */}
            <View style={[globalStyles.glassPanel, styles.planCard]}>
              <Text style={styles.planTitle}>Basic</Text>
              <Text style={styles.price}>Free</Text>
              <View style={styles.featureRow}>
                <CheckCircle color={COLORS.textMuted} size={20} />
                <Text style={styles.featureText}>Pay per ride ($0.15/min)</Text>
              </View>
              <View style={styles.featureRow}>
                <CheckCircle color={COLORS.textMuted} size={20} />
                <Text style={styles.featureText}>Standard e-bikes</Text>
              </View>
              <TouchableOpacity style={[globalStyles.btnPrimary, { backgroundColor: COLORS.bgCard, marginTop: 20 }]} onPress={onClose}>
                <Text style={globalStyles.btnPrimaryText}>Current Plan</Text>
              </TouchableOpacity>
            </View>

            {/* Pro Tier */}
            <View style={[globalStyles.glassPanel, styles.planCard, styles.proCard]}>
              <View style={styles.badge}>
                <Star color="#eab308" size={16} fill="#eab308" />
                <Text style={styles.badgeText}>POPULAR</Text>
              </View>
              <Text style={styles.planTitle}>Pedal Pro</Text>
              <Text style={styles.price}>$9.99<Text style={styles.pricePeriod}>/mo</Text></Text>
              
              <View style={styles.featureRow}>
                <CheckCircle color={COLORS.primaryAccent} size={20} />
                <Text style={[styles.featureText, { color: COLORS.textMain }]}>First 30 mins FREE daily</Text>
              </View>
              <View style={styles.featureRow}>
                <CheckCircle color={COLORS.primaryAccent} size={20} />
                <Text style={[styles.featureText, { color: COLORS.textMain }]}>Priority unlocks</Text>
              </View>
              <View style={styles.featureRow}>
                <CheckCircle color={COLORS.primaryAccent} size={20} />
                <Text style={[styles.featureText, { color: COLORS.textMain }]}>Premium e-bike access</Text>
              </View>

              <TouchableOpacity style={[globalStyles.btnPrimary, { marginTop: 20 }]} onPress={onClose}>
                <Text style={globalStyles.btnPrimaryText}>Get Pro</Text>
              </TouchableOpacity>
            </View>
            <View style={{ height: 40 }} />
          </ScrollView>
        </View>
      </View>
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
    height: '85%',
  },
  closeBtn: {
    alignSelf: 'flex-end',
    padding: 8,
    backgroundColor: COLORS.glassBg,
    borderRadius: 20,
  },
  planCard: {
    marginBottom: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  proCard: {
    borderColor: COLORS.primaryAccent,
    borderWidth: 2,
    backgroundColor: 'rgba(16, 185, 129, 0.05)',
  },
  planTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primaryAccent,
    marginBottom: 20,
  },
  pricePeriod: {
    fontSize: 18,
    color: COLORS.textMuted,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    marginLeft: 10,
    fontSize: 16,
    color: COLORS.textMuted,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: 'rgba(234, 179, 8, 0.15)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderBottomLeftRadius: 16,
  },
  badgeText: {
    color: '#eab308',
    fontWeight: 'bold',
    fontSize: 12,
    marginLeft: 4,
  }
});

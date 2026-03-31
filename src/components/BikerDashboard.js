import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, StyleSheet, Switch } from 'react-native';
import MapView from 'react-native-maps';
import { Power, Navigation, DollarSign, Activity, Percent } from 'lucide-react-native';
import { COLORS, globalStyles } from '../theme';

export default function BikerDashboard({ onOffline, mapRegion, onRecenter }) {
  const [isOnline, setIsOnline] = useState(true);

  return (
    <View style={globalStyles.container}>
      {/* Background Map view */}
      <MapView 
        style={StyleSheet.absoluteFillObject}
        region={mapRegion}
        showsUserLocation={true}
        userInterfaceStyle="dark"
      />

      {/* Top Header Panel */}
      <View style={styles.topContainer}>
        <SafeAreaView>
          <View style={styles.glassHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Switch 
                value={isOnline} 
                onValueChange={setIsOnline} 
                trackColor={{ false: '#3f3f46', true: COLORS.primaryAccent }}
                thumbColor="#fff"
              />
              <Text style={{ color: isOnline ? COLORS.textMain : COLORS.textMuted, fontSize: 16, fontWeight: 'bold', marginLeft: 12 }}>
                {isOnline ? 'Online - Finding rides' : 'Offline'}
              </Text>
            </View>
            
            <TouchableOpacity onPress={onOffline} style={{ padding: 8, backgroundColor: 'rgba(255, 59, 48, 0.1)', borderRadius: 20 }}>
              <Power color="#ff3b30" size={24} />
            </TouchableOpacity>
          </View>
        </SafeAreaView>

        {/* Recenter Button */}
        <TouchableOpacity 
          style={{ position: 'absolute', top: 110, right: 20, padding: 12, backgroundColor: COLORS.glassBg, borderRadius: 30 }}
          onPress={onRecenter}
        >
          <Navigation color={COLORS.primaryAccent} size={24} />
        </TouchableOpacity>
      </View>

      {/* Bottom Metrics Panel */}
      <View style={styles.bottomContainer}>
        <View style={styles.glassBottomPanel}>
          
          <View style={{ alignItems: 'center', marginBottom: 20 }}>
            <Text style={{ color: COLORS.textMuted, fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.5 }}>
              Today's Earnings
            </Text>
            <Text style={{ color: COLORS.primaryAccent, fontSize: 48, fontWeight: '900', marginTop: 5 }}>
              $142.50
            </Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Activity color={COLORS.textMain} size={20} style={{ marginBottom: 5 }} />
              <Text style={{ color: COLORS.textMain, fontSize: 18, fontWeight: 'bold' }}>14</Text>
              <Text style={{ color: COLORS.textMuted, fontSize: 12 }}>Trips</Text>
            </View>
            <View style={[styles.statBox, { borderLeftWidth: 1, borderRightWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }]}>
              <DollarSign color={COLORS.textMain} size={20} style={{ marginBottom: 5 }} />
              <Text style={{ color: COLORS.textMain, fontSize: 18, fontWeight: 'bold' }}>4h 32m</Text>
              <Text style={{ color: COLORS.textMuted, fontSize: 12 }}>Online</Text>
            </View>
            <View style={styles.statBox}>
              <Percent color={COLORS.textMain} size={20} style={{ marginBottom: 5 }} />
              <Text style={{ color: COLORS.textMain, fontSize: 18, fontWeight: 'bold' }}>98%</Text>
              <Text style={{ color: COLORS.textMuted, fontSize: 12 }}>Acceptance</Text>
            </View>
          </View>

        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  glassHeader: {
    backgroundColor: COLORS.glassBg,
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 40,
  },
  glassBottomPanel: {
    backgroundColor: COLORS.glassBg,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(30, 41, 59, 0.3)',
    borderRadius: 16,
    paddingVertical: 15,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  }
});

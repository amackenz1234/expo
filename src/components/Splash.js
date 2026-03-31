import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Text, Dimensions } from 'react-native';
import { Bike } from 'lucide-react-native';
import { COLORS, globalStyles } from '../theme';

const { width, height } = Dimensions.get('window');

export default function Splash({ onFinish }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Pulse sequence
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Wait and fade out
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }).start(() => {
        if (onFinish) onFinish();
      });
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Animated.View style={{ transform: [{ scale: pulseAnim }], alignItems: 'center' }}>
        <View style={styles.iconContainer}>
          <Bike color={COLORS.primaryAccent} size={80} />
        </View>
        <Text style={[globalStyles.h1, { fontSize: 48, marginBottom: 8, color: COLORS.textMain }]}>
          Pedal
        </Text>
        <Text style={[globalStyles.p, { letterSpacing: 2, fontSize: 14, textTransform: 'uppercase' }]}>
          Your city on two wheels
        </Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    width, height,
    backgroundColor: COLORS.bgDark,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  iconContainer: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    padding: 30,
    borderRadius: 60,
    marginBottom: 24,
    shadowColor: COLORS.primaryAccent,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 5,
  }
});

import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, StatusBar, Animated, TextInput, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import { COLORS, globalStyles } from './src/theme';
import { Bike, User, Navigation, Settings, LocateFixed, MapPin, ArrowLeft } from 'lucide-react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import * as Location from 'expo-location';
import Splash from './src/components/Splash';
import SettingsModal from './src/components/SettingsModal';
import BikerVerification from './src/components/BikerVerification';
import BikerProfileSetup from './src/components/BikerProfileSetup';
import BikerSignUp from './src/components/BikerSignUp';
import BikerDashboard from './src/components/BikerDashboard';

export default function App() {
  const [role, setRole] = useState(null);
  const [splashVisible, setSplashVisible] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [location, setLocation] = useState(null);
  const [destination, setDestination] = useState('');
  const [mapRegion, setMapRegion] = useState({
    latitude: 43.6532, longitude: -79.3832, latitudeDelta: 0.0922, longitudeDelta: 0.0421,
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedPOI, setSelectedPOI] = useState(null);

  // Animated values for premium entry effect
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(50))[0];

  useEffect(() => {
    if (!role && !splashVisible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 20,
          friction: 7,
          useNativeDriver: true,
        })
      ]).start();
    } else {
      fadeAnim.setValue(0);
      slideAnim.setValue(50);
    }
  }, [role, splashVisible]);

  // Free OpenStreetMap Nominatim API for real geolocation autocomplete
  const fetchPOIs = async (query) => {
    if (query.trim().length < 3) {
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    try {
      let url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=4`;
      if (location && location.coords) {
        url += `&lat=${location.coords.latitude}&lon=${location.coords.longitude}`;
      }
      
      const res = await fetch(url, {
        headers: { 'User-Agent': 'PedalNativeApp/1.0' }
      });
      const data = await res.json();
      setSearchResults(data);
    } catch (e) {
      console.warn('Search error', e);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchChange = (text) => {
    setDestination(text);
    // Simple 500ms timeout
    setTimeout(() => {
       fetchPOIs(text);
    }, 500);
  };

  const handleSelectPOI = (item) => {
    setDestination(item.display_name.split(',')[0]); // Keep just the main name
    setSearchResults([]);
    setSelectedPOI(item);
    setMapRegion({
      latitude: parseFloat(item.lat),
      longitude: parseFloat(item.lon),
      latitudeDelta: 0.01,
      longitudeDelta: 0.005, // zoom in closely to the result
    });
  };

  useEffect(() => {
    if (role === 'rider' || role === 'biker_dashboard') {
      (async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') return;
        let loc = await Location.getCurrentPositionAsync({});
        setLocation(loc);
        setMapRegion({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
          latitudeDelta: 0.0422,
          longitudeDelta: 0.0221,
        });
      })();
    }
  }, [role]);

  const handleRecenter = async () => {
    let loc = await Location.getCurrentPositionAsync({});
    setLocation(loc);
    setMapRegion({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
      latitudeDelta: 0.0422,
      longitudeDelta: 0.0221,
    });
  };

  if (splashVisible) {
    return <Splash onFinish={() => setSplashVisible(false)} />;
  }

  if (role === 'biker_signup') {
    return <BikerSignUp onFinish={() => setRole('biker')} onCancel={() => setRole(null)} />;
  }

  if (role === 'biker') {
    return <BikerVerification onFinish={() => setRole('biker_profile_setup')} onCancel={() => setRole(null)} />;
  }

  if (role === 'biker_profile_setup') {
    return <BikerProfileSetup onFinish={() => setRole('biker_dashboard')} onCancel={() => setRole(null)} />;
  }

  if (role === 'biker_dashboard') {
    return <BikerDashboard onOffline={() => setRole(null)} mapRegion={mapRegion} onRecenter={handleRecenter} />;
  }

  if (role === 'rider') {
    return (
      <View style={globalStyles.container}>
        <MapView 
          style={{ flex: 1 }} 
          region={mapRegion}
          showsUserLocation={true}
          userInterfaceStyle="dark"
        >
          {selectedPOI && (
            <>
              <Marker 
                coordinate={{ latitude: parseFloat(selectedPOI.lat), longitude: parseFloat(selectedPOI.lon) }}
                title={selectedPOI.display_name.split(',')[0]}
              />
              <Circle 
                center={{ latitude: parseFloat(selectedPOI.lat), longitude: parseFloat(selectedPOI.lon) }}
                radius={250}
                fillColor="rgba(16, 185, 129, 0.2)"
                strokeColor="rgba(16, 185, 129, 0.5)"
                strokeWidth={2}
              />
            </>
          )}
        </MapView>
        {/* Recenter Button */}
        <TouchableOpacity 
          style={{ position: 'absolute', top: 60, right: 20, padding: 12, backgroundColor: COLORS.glassBg, borderRadius: 30 }}
          onPress={handleRecenter}
        >
          <LocateFixed color={COLORS.primaryAccent} size={24} />
        </TouchableOpacity>

        <View style={{ position: 'absolute', bottom: 40, left: 20, right: 20 }}>
          <View style={globalStyles.glassPanel}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15 }}>
              <TouchableOpacity 
                onPress={() => { setRole(null); setSearchResults([]); setDestination(''); setSelectedPOI(null); }} 
                style={{ marginRight: 10, padding: 4 }}
              >
                <ArrowLeft color={COLORS.textMain} size={24} />
              </TouchableOpacity>
              <Text style={{ color: COLORS.textMain, fontSize: 18, fontWeight: 'bold' }}>Where to?</Text>
            </View>
            
            <TextInput  
              style={{
                backgroundColor: 'rgba(30, 41, 59, 0.5)',
                borderWidth: 1,
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: 12,
                padding: 16,
                color: '#fff',
                fontSize: 16,
                marginBottom: searchResults.length > 0 ? 0 : 15
              }}
              placeholder="Search destination..."
              placeholderTextColor={COLORS.textMuted}
              value={destination}
              onChangeText={handleSearchChange}
            />

            {/* Live Autocomplete Results */}
            {searchResults.length > 0 && (
              <ScrollView 
                style={{ maxHeight: 180, paddingVertical: 10 }}
                keyboardShouldPersistTaps="handled"
              >
                {searchResults.map((item, idx) => (
                  <TouchableOpacity 
                    key={item.place_id || idx} 
                    style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' }}
                    onPress={() => handleSelectPOI(item)}
                  >
                    <MapPin color={COLORS.textMuted} size={20} />
                    <Text style={{ color: COLORS.textMain, marginLeft: 12, fontSize: 14, flex: 1 }} numberOfLines={2}>
                      {item.display_name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}

            {isSearching && <ActivityIndicator color={COLORS.primaryAccent} style={{ marginVertical: 10 }} />}
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgDark }}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* Dynamic Map Background */}
      <View style={StyleSheet.absoluteFillObject}>
        <MapView
          style={{ flex: 1 }}
          initialRegion={{
            latitude: 43.6532,
            longitude: -79.3832,
            latitudeDelta: 0.03,
            longitudeDelta: 0.03,
          }}
          userInterfaceStyle="dark"
          pitchEnabled={false}
          rotateEnabled={false}
          scrollEnabled={false}
          zoomEnabled={false}
          showsTraffic={false}
          showsBuildings={false}
          showsPointsOfInterest={false}
        />
        <View style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(15, 23, 42, 0.75)' }]} />
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        {/* Settings Button */}
        <View style={{ position: 'absolute', top: 60, right: 30, zIndex: 10 }}>
          <TouchableOpacity 
            onPress={() => setShowSettings(true)} 
            style={{ 
              padding: 12, 
              backgroundColor: 'rgba(255, 255, 255, 0.15)', 
              borderRadius: 30,
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.05)'
            }}
          >
            <Settings color={COLORS.textMain} size={24} />
          </TouchableOpacity>
        </View>

        <Animated.View style={{ flex: 1, padding: 30, justifyContent: 'flex-end', opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <View style={{ alignItems: 'flex-start', marginBottom: 40 }}>
            <View style={{ backgroundColor: COLORS.primaryAccent, padding: 16, borderRadius: 24, marginBottom: 20 }}>
              <Bike color="#fff" size={40} />
            </View>
            <Text style={{ fontSize: 48, fontWeight: '800', color: COLORS.textMain, letterSpacing: -1, marginBottom: 8 }}>
              Pedal
            </Text>
            <Text style={{ fontSize: 18, color: COLORS.textMuted, fontWeight: '500' }}>
              Your city. Unlocked.
            </Text>
          </View>

          <TouchableOpacity 
            style={[globalStyles.glassPanel, { 
              marginBottom: 16, 
              flexDirection: 'row', 
              alignItems: 'center',
              backgroundColor: 'rgba(16, 185, 129, 0.15)',
              borderColor: 'rgba(16, 185, 129, 0.3)',
              paddingVertical: 28,
              borderRadius: 24
            }]}
            activeOpacity={0.8}
            onPress={() => setRole('rider')}
          >
            <View style={{ backgroundColor: 'rgba(16, 185, 129, 0.2)', padding: 16, borderRadius: 20, marginRight: 20 }}>
              <User color={COLORS.primaryAccent} size={32} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: COLORS.textMain, fontSize: 20, fontWeight: 'bold', marginBottom: 4 }}>Need a ride?</Text>
              <Text style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 14 }}>Find and unlock bikes nearby</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[globalStyles.glassPanel, { 
              flexDirection: 'row', 
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderColor: 'rgba(255, 255, 255, 0.1)',
              paddingVertical: 28,
              borderRadius: 24,
              marginBottom: 20
            }]}
            activeOpacity={0.8}
            onPress={() => setRole('biker_signup')} // Route to Biker Account Signup
          >
            <View style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', padding: 16, borderRadius: 20, marginRight: 20 }}>
              <Navigation color={COLORS.textMain} size={32} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: COLORS.textMain, fontSize: 20, fontWeight: 'bold', marginBottom: 4 }}>I'm a Biker</Text>
              <Text style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 14 }}>Earn money by sharing your bike</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        <SettingsModal visible={showSettings} onClose={() => setShowSettings(false)} />
      </SafeAreaView>
    </View>
  );
}

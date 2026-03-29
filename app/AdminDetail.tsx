import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';

export default function AdminDetail() {
  const [acOn, setAcOn] = useState(false);
  const [lampOn, setLampOn] = useState(true);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.iconBtn}>
            <Text style={styles.iconText}>⇦</Text>
          </TouchableOpacity>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconBtn}>
              <Text style={styles.iconText}>🔔</Text>
            </TouchableOpacity>
            <Image source={require('../assets/logopdp.png')} style={styles.logoImage} />
          </View>
        </View>

        {/* Detail Card */}
        <View style={styles.detailCard}>
          {/* Sub Header Maroon */}
          <View style={styles.subHeaderMaroon}>
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <Text style={styles.backArrow}>←</Text>
              <Text style={styles.backText}>Kembali</Text>
            </TouchableOpacity>
            <Text style={styles.detailTitle}>Detail kelas 02-003</Text>
            <Text style={styles.monitorIcon}>🖥️</Text>
          </View>

          <View style={styles.detailContent}>
            {/* Status Sensor */}
            <View style={styles.sensorSection}>
              <Text style={styles.sectionLabel}>Status sensor</Text>
              <View style={styles.sensorItem}>
                <Text style={styles.sensorIcon}>👤</Text>
                <Text style={styles.sensorText}>Orang terdeteksi : 0 orang</Text>
              </View>
              <View style={styles.sensorItem}>
                <Text style={styles.sensorIcon}>🌡️</Text>
                <Text style={styles.sensorText}>Suhu ruangan : 36 derajat</Text>
              </View>
              <View style={styles.sensorItem}>
                <Text style={styles.sensorIcon}>📦</Text>
                <Text style={styles.sensorText}>Alat terdeteksi : Ac, lampu</Text>
              </View>
            </View>

            {/* Device Control */}
            <View style={styles.deviceControl}>
              <Text style={styles.sectionLabel}>Kontrol perangkat</Text>

              {/* AC */}
              <View style={styles.controlItem}>
                <View style={styles.controlLeft}>
                  <Text style={styles.deviceIcon}>💨</Text>
                  <Text style={styles.deviceText}>AC unit 1</Text>
                </View>
                <TouchableOpacity
                  style={[styles.toggleSwitch, acOn ? styles.toggleOn : styles.toggleOff]}
                  onPress={() => setAcOn(!acOn)}
                >
                  <Text style={styles.toggleLabel}>{acOn ? 'On' : 'Off'}</Text>
                  <View style={[styles.toggleCircle, acOn ? styles.circleRight : styles.circleLeft]} />
                </TouchableOpacity>
              </View>

              {/* Lampu */}
              <View style={styles.controlItem}>
                <View style={styles.controlLeft}>
                  <Text style={styles.deviceIcon}>💡</Text>
                  <Text style={styles.deviceText}>Lampu kelas</Text>
                </View>
                <TouchableOpacity
                  style={[styles.toggleSwitch, lampOn ? styles.toggleOn : styles.toggleOff]}
                  onPress={() => setLampOn(!lampOn)}
                >
                  <Text style={styles.toggleLabel}>{lampOn ? 'On' : 'Off'}</Text>
                  <View style={[styles.toggleCircle, lampOn ? styles.circleRight : styles.circleLeft]} />
                </TouchableOpacity>
              </View>

              <Text style={styles.logText}>
                <Text style={{ fontWeight: 'bold' }}>Log terakhir :</Text> Pak ahmad mematikan AC pukul 16:00
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navBtn} onPress={() => router.push('/admindashboard')}>
          <Text style={styles.navIcon}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn}>
          <Text style={[styles.navIcon, styles.navActive]}>🖥️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f8f4' },
  scroll: { padding: 15, paddingBottom: 100 },

  
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  headerRight: { flexDirection: 'row', gap: 15, alignItems: 'center' },
  iconBtn: { backgroundColor: 'white', borderRadius: 12, padding: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  iconText: { fontSize: 18 },
  logoImage: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'white' },

  
  detailCard: { backgroundColor: 'white', borderRadius: 4, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },

 
  subHeaderMaroon: { backgroundColor: '#901313', padding: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  backArrow: { color: 'white', fontSize: 18 },
  backText: { color: 'white', fontSize: 14 },
  detailTitle: { color: 'white', fontSize: 14, fontWeight: 'bold' },
  monitorIcon: { fontSize: 22, color: 'white' },

  
  detailContent: { padding: 15, backgroundColor: '#f9f8f4', gap: 15 },

  
  sensorSection: { backgroundColor: '#901313', borderRadius: 8, padding: 15 },
  sectionLabel: { color: 'white', fontSize: 14, fontWeight: 'bold', marginBottom: 12 },
  sensorItem: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  sensorIcon: { fontSize: 18 },
  sensorText: { color: 'white', fontSize: 13 },

  
  deviceControl: { backgroundColor: '#901313', borderRadius: 8, padding: 15 },
  controlItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  controlLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  deviceIcon: { fontSize: 20 },
  deviceText: { color: 'white', fontSize: 13 },

 
  toggleSwitch: { width: 60, height: 24, borderRadius: 20, paddingHorizontal: 5, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', position: 'relative' },
  toggleOn: { backgroundColor: '#c9524e' },
  toggleOff: { backgroundColor: '#6a8ba3' },
  toggleLabel: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  toggleCircle: { width: 18, height: 18, backgroundColor: 'white', borderRadius: 9, position: 'absolute' },
  circleLeft: { left: 4 },
  circleRight: { right: 4 },

  logText: { color: 'white', fontSize: 11, marginTop: 20, paddingTop: 10, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.2)' },


  bottomNav: { position: 'absolute', bottom: 20, left: '5%', right: '5%', backgroundColor: '#fdfcf9', borderRadius: 40, flexDirection: 'row', justifyContent: 'space-around', padding: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  navBtn: { padding: 5 },
  navIcon: { fontSize: 26, color: '#888' },
  navActive: { color: '#901313' },
});

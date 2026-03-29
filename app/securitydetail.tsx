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

export default function SecurityDetail() {
  const [acOn, setAcOn] = useState(false);
  const [lampOn, setLampOn] = useState(true);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.topNav}>
          <TouchableOpacity style={[styles.iconBox, styles.shadow]} onPress={() => router.replace('/login')}>
            <Text style={styles.iconText}>⇦</Text>
          </TouchableOpacity>
          <View style={styles.rightGroup}>
            <TouchableOpacity style={[styles.iconBox, styles.shadow]}>
              <Text style={styles.iconText}>🔔</Text>
            </TouchableOpacity>
            <Image source={require('../assets/logopdp.png')} style={styles.logoImage} />
          </View>
        </View>

        {/* Detail Card */}
        <View style={[styles.detailCard, styles.shadow]}>
          {/* Title Bar */}
          <View style={styles.titleBar}>
            <TouchableOpacity style={styles.backLink} onPress={() => router.back()}>
              <Text style={styles.backArrow}>←</Text>
              <Text style={styles.backText}>Kembali</Text>
            </TouchableOpacity>
            <Text style={styles.titleText}>Detail kelas 02-003</Text>
            <Text style={styles.monitorIcon}>🖥️</Text>
          </View>

          <View style={styles.cardContent}>
            {/* Status Sensor */}
            <View style={styles.darkRedBox}>
              <Text style={styles.boxTitle}>Status sensor</Text>
              <View style={styles.infoRow}>
                <Text style={styles.rowIcon}>👤</Text>
                <Text style={styles.rowText}>Orang terdeteksi : 0 orang</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.rowIcon}>🌡️</Text>
                <Text style={styles.rowText}>Suhu ruangan : 36 derajat</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.rowIcon}>📦</Text>
                <Text style={styles.rowText}>Alat terdeteksi : Ac, lampu</Text>
              </View>
            </View>

            {/* Kontrol Perangkat */}
            <View style={styles.darkRedBox}>
              <Text style={styles.boxTitle}>Kontrol perangkat</Text>

              {/* AC */}
              <View style={styles.controlRow}>
                <View style={styles.labelWithIcon}>
                  <Text style={styles.rowIcon}>💨</Text>
                  <Text style={styles.rowText}>AC unit 1</Text>
                </View>
                <TouchableOpacity
                  style={[styles.toggle, acOn ? styles.toggleOn : styles.toggleOff]}
                  onPress={() => setAcOn(!acOn)}
                >
                  <View style={[styles.toggleThumb, acOn ? styles.thumbRight : styles.thumbLeft]} />
                  <Text style={[styles.toggleText, acOn ? styles.toggleTextRight : styles.toggleTextLeft]}>
                    {acOn ? 'On' : 'Off'}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Lampu */}
              <View style={styles.controlRow}>
                <View style={styles.labelWithIcon}>
                  <Text style={styles.rowIcon}>💡</Text>
                  <Text style={styles.rowText}>Lampu kelas</Text>
                </View>
                <TouchableOpacity
                  style={[styles.toggle, lampOn ? styles.toggleOn : styles.toggleOff]}
                  onPress={() => setLampOn(!lampOn)}
                >
                  <View style={[styles.toggleThumb, lampOn ? styles.thumbRight : styles.thumbLeft]} />
                  <Text style={[styles.toggleText, lampOn ? styles.toggleTextRight : styles.toggleTextLeft]}>
                    {lampOn ? 'On' : 'Off'}
                  </Text>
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
      <View style={[styles.bottomBar, styles.shadow]}>
        <TouchableOpacity style={styles.navBtn} onPress={() => router.push('/securitydashboard')}>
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
  scroll: { padding: 15, paddingBottom: 100, alignItems: 'center' },
  shadow: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },

  // Header
  topNav: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  rightGroup: { flexDirection: 'row', gap: 15, alignItems: 'center' },
  iconBox: { backgroundColor: 'white', padding: 10, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  iconText: { fontSize: 18 },
  logoImage: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'white' },

  // Detail Card
  detailCard: { width: '100%', maxWidth: 400, backgroundColor: 'white', borderRadius: 5, overflow: 'hidden' },

  // Title Bar
  titleBar: { backgroundColor: '#901313', padding: 12, paddingHorizontal: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  backLink: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  backArrow: { color: 'white', fontSize: 18 },
  backText: { color: 'white', fontSize: 13 },
  titleText: { color: 'white', fontSize: 14, fontWeight: 'bold' },
  monitorIcon: { fontSize: 20 },

  // Card Content
  cardContent: { padding: 15, gap: 20 },

  // Dark Red Box
  darkRedBox: { backgroundColor: '#901313', borderRadius: 10, padding: 18 },
  boxTitle: { color: 'white', fontSize: 14, fontWeight: '600', marginBottom: 15 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  controlRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  labelWithIcon: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowIcon: { fontSize: 18 },
  rowText: { color: 'white', fontSize: 13 },

  // Toggle
  toggle: { width: 55, height: 24, borderRadius: 15, justifyContent: 'center', position: 'relative' },
  toggleOn: { backgroundColor: '#a52a2a', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
  toggleOff: { backgroundColor: '#6a89a7' },
  toggleThumb: { width: 20, height: 20, backgroundColor: 'white', borderRadius: 10, position: 'absolute', zIndex: 2 },
  thumbLeft: { left: 2 },
  thumbRight: { right: 2 },
  toggleText: { color: 'white', fontSize: 10, fontWeight: 'bold', position: 'absolute', width: '100%', textAlign: 'center' },
  toggleTextLeft: { paddingLeft: 20 },
  toggleTextRight: { paddingRight: 20 },

  logText: { color: 'white', fontSize: 11, marginTop: 20, paddingTop: 10, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.2)' },

  // Bottom Nav
  bottomBar: { position: 'absolute', bottom: 20, left: '5%', right: '5%', backgroundColor: '#f8f5f0', flexDirection: 'row', justifyContent: 'space-around', padding: 12, borderRadius: 35 },
  navBtn: { padding: 4 },
  navIcon: { fontSize: 26, color: '#888' },
  navActive: { color: '#901313' },
});

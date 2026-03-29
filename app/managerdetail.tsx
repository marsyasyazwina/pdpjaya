import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  Modal,
  FlatList,
} from 'react-native';
import { router } from 'expo-router';
import { BarChart } from 'react-native-chart-kit';

const { width } = Dimensions.get('window');

type TabKey = 'harian' | 'mingguan' | 'bulanan';

const dataMap: Record<TabKey, {
  label: string;
  list: { date: string; usage: string }[];
  chartLabels: string[];
  chartData: number[];
}> = {
  harian: {
    label: 'Log penggunaan harian',
    list: [
      { date: 'Kamis, 29 Maret 2026', usage: '150 KwH' },
      { date: 'Rabu, 28 Maret 2026', usage: '142 KwH' },
      { date: 'Selasa, 27 Maret 2026', usage: '138 KwH' },
    ],
    chartLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    chartData: [40, 75, 85, 90, 95, 70],
  },
  mingguan: {
    label: 'Log penggunaan mingguan',
    list: [
      { date: 'Minggu ke-4, Maret', usage: '980 KwH' },
      { date: 'Minggu ke-3, Maret', usage: '1.100 KwH' },
      { date: 'Minggu ke-2, Maret', usage: '950 KwH' },
    ],
    chartLabels: ['W1', 'W2', 'W3', 'W4'],
    chartData: [70, 80, 100, 90],
  },
  bulanan: {
    label: 'Log penggunaan bulanan',
    list: [
      { date: 'Maret 2026', usage: '1.250 KwH' },
      { date: 'Februari 2026', usage: '1.150 KwH' },
      { date: 'Januari 2026', usage: '1.300 KwH' },
    ],
    chartLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
    chartData: [60, 80, 100, 90, 70, 85],
  },
};

const months = [
  'Januari, 2026', 'Februari, 2026', 'Maret, 2026',
  'April, 2026', 'Mei, 2026', 'Juni, 2026',
];

const chartConfig = {
  backgroundGradientFrom: '#ffffff',
  backgroundGradientTo: '#ffffff',
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(127, 29, 29, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(156, 163, 175, ${opacity})`,
  barPercentage: 0.5,
  propsForBackgroundLines: { stroke: '#e5e7eb' },
};

export default function ManagerDetail() {
  const [activeTab, setActiveTab] = useState<TabKey>('harian');
  const [showMonths, setShowMonths] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('Maret, 2026');

  const currentData = dataMap[activeTab];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail log bulanan</Text>
        <Image source={require('../assets/logopdp.png')} style={styles.logoImage} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Total KWH Card */}
        <View style={styles.cardTotal}>
          <Text style={styles.cardLabel}>Total KWH bulan ini</Text>
          <View style={styles.displayBox}>
            <Text style={styles.bigNum}>1.250</Text>
            <Text style={styles.unit}> kWh</Text>
          </View>

          {/* Dropdown Month */}
          <TouchableOpacity style={styles.dropdown} onPress={() => setShowMonths(true)}>
            <Text style={styles.dropdownText}>{selectedMonth}</Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Chart */}
        <View style={styles.chartCard}>
          <Text style={styles.chartLabel}>Grafik penggunaan {activeTab}</Text>
          <BarChart
            data={{
              labels: currentData.chartLabels,
              datasets: [{ data: currentData.chartData }],
            }}
            width={width - 70}
            height={180}
            chartConfig={chartConfig}
            fromZero
            showBarTops={false}
            style={{ borderRadius: 16 }}
          />
        </View>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          {(['harian', 'mingguan', 'bulanan'] as TabKey[]).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Log List */}
        <View style={styles.logContainer}>
          <View style={styles.logHeader}>
            <Text style={styles.logHeaderText}>{currentData.label}</Text>
          </View>
          {currentData.list.map((item, index) => (
            <View key={index} style={[styles.logItem, index === currentData.list.length - 1 && styles.logItemLast]}>
              <View style={styles.logInfo}>
                <Text style={styles.logIcon}>📅</Text>
                <Text style={styles.logDate}>{item.date}</Text>
              </View>
              <Text style={styles.logUsage}>{item.usage}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.homeBtn} onPress={() => router.push('/manager')}>
          <Text style={styles.homeBtnIcon}>🏠</Text>
        </TouchableOpacity>
      </View>

      {/* Month Picker Modal */}
      <Modal visible={showMonths} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setShowMonths(false)}>
          <View style={styles.monthMenu}>
            {months.map((m) => (
              <TouchableOpacity
                key={m}
                style={[styles.monthItem, selectedMonth === m && styles.monthItemSelected]}
                onPress={() => { setSelectedMonth(m); setShowMonths(false); }}
              >
                <Text style={[styles.monthText, selectedMonth === m && styles.monthTextSelected]}>{m}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  scroll: { padding: 20, paddingBottom: 100 },

  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: 'white', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3 },
  backBtn: { padding: 4 },
  backArrow: { fontSize: 30, color: '#374151', lineHeight: 32 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#7f1d1d' },
  logoImage: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'white' },

  // Card Total
  cardTotal: { backgroundColor: '#7f1d1d', borderRadius: 24, padding: 24, marginBottom: 24, shadowColor: '#7f1d1d', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.25, shadowRadius: 12, elevation: 6 },
  cardLabel: { color: 'white', fontSize: 16, opacity: 0.9, marginBottom: 15 },
  displayBox: { flexDirection: 'row', alignItems: 'baseline', borderBottomWidth: 2, borderBottomColor: 'rgba(255,255,255,0.3)', paddingBottom: 10, marginBottom: 15 },
  bigNum: { color: 'white', fontSize: 40, fontWeight: 'bold' },
  unit: { color: 'white', fontSize: 20, opacity: 0.8 },

  // Dropdown
  dropdown: { backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 10, alignSelf: 'flex-start' },
  dropdownText: { color: '#374151', fontSize: 14, fontWeight: '500' },
  dropdownArrow: { color: '#374151', fontSize: 10 },

  // Chart
  chartCard: { backgroundColor: 'white', borderRadius: 24, padding: 20, marginBottom: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  chartLabel: { color: '#6b7280', fontWeight: '600', fontSize: 14, marginBottom: 16 },

  // Tabs
  tabContainer: { flexDirection: 'row', backgroundColor: 'white', borderRadius: 18, padding: 6, marginBottom: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 6, elevation: 1 },
  tabBtn: { flex: 1, paddingVertical: 12, borderRadius: 14, alignItems: 'center' },
  tabBtnActive: { backgroundColor: '#fdf2f2' },
  tabText: { color: '#6b7280', fontWeight: '600' },
  tabTextActive: { color: '#a60d0d' },

  // Log
  logContainer: { backgroundColor: '#7f1d1d', borderRadius: 20, overflow: 'hidden' },
  logHeader: { backgroundColor: 'rgba(0,0,0,0.1)', padding: 12, paddingHorizontal: 20 },
  logHeaderText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  logItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)' },
  logItemLast: { borderBottomWidth: 0 },
  logInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logIcon: { fontSize: 18 },
  logDate: { color: 'white', fontSize: 14 },
  logUsage: { color: 'white', fontWeight: 'bold', fontSize: 14 },

  // Bottom Nav
  bottomNav: { position: 'absolute', bottom: 15, left: '5%', right: '5%', backgroundColor: 'white', borderRadius: 50, padding: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.12, shadowRadius: 15, elevation: 5 },
  homeBtn: { backgroundColor: '#fdf2f2', paddingVertical: 8, paddingHorizontal: 24, borderRadius: 20 },
  homeBtnIcon: { fontSize: 24 },

  // Month Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' },
  monthMenu: { backgroundColor: 'white', borderRadius: 12, padding: 8, width: 200, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 15, elevation: 10 },
  monthItem: { padding: 12, borderRadius: 8 },
  monthItemSelected: { backgroundColor: '#fef2f2' },
  monthText: { color: '#374151', fontSize: 14 },
  monthTextSelected: { color: '#7f1d1d', fontWeight: 'bold' },
});

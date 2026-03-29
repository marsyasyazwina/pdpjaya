import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { BarChart } from 'react-native-chart-kit';

const { width } = Dimensions.get('window');

const chartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  datasets: [
    {
      data: [90, 155, 175, 190, 195, 215],
    },
  ],
};

const chartConfig = {
  backgroundGradientFrom: '#ffffff',
  backgroundGradientTo: '#ffffff',
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(166, 13, 13, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
  barPercentage: 0.4,
  propsForBackgroundLines: {
    stroke: '#eeeeee',
    strokeDasharray: '3 3',
  },
};

export default function ManagerDashboard() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.replace('/login')}>
            <Text style={styles.iconText}>⇦</Text>
          </TouchableOpacity>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconBtn}>
              <Text style={styles.iconText}>🔔</Text>
            </TouchableOpacity>
            <Image source={require('../assets/logopdp.png')} style={styles.logoImage} />
          </View>
        </View>

        {/* KWH Card */}
        <View style={styles.kwhCard}>
          <Text style={styles.kwhLabel}>Total KWH bulan ini</Text>
          <Text style={styles.kwhValue}>1.250 KWH</Text>
        </View>

        {/* Bar Chart */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Grafik penggunaan harian</Text>
          <BarChart
            data={chartData}
            width={width - 70}
            height={220}
            chartConfig={chartConfig}
            fromZero
            showBarTops={false}
            withInnerLines={true}
            style={{ borderRadius: 16 }}
          />
        </View>

        {/* Detail Button */}
        <TouchableOpacity style={styles.btnDetail} onPress={() => router.push('/managerdetail')}>
          <Text style={styles.btnDetailText}>Lihat detail log bulan ini</Text>
          <Text style={styles.btnDetailIcon}>›</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navActive}>
          <Text style={styles.navActiveIcon}>🏠</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#efefef' },
  scroll: { padding: 20, paddingBottom: 100 },

  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { width: 42, height: 42, backgroundColor: 'white', borderRadius: 12, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3 },
  iconText: { fontSize: 18 },
  logoImage: { width: 45, height: 45, borderRadius: 22, borderWidth: 2, borderColor: 'white' },

  // KWH Card
  kwhCard: { backgroundColor: '#a60d0d', borderRadius: 20, padding: 24, marginBottom: 25, alignItems: 'center', shadowColor: '#a60d0d', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 15, elevation: 8 },
  kwhLabel: { color: 'white', fontSize: 16, fontWeight: '500', opacity: 0.9, marginBottom: 8 },
  kwhValue: { color: 'white', fontSize: 28, fontWeight: '700' },

  // Chart
  chartCard: { backgroundColor: 'white', borderRadius: 25, padding: 20, marginBottom: 25, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 3 },
  chartTitle: { color: '#6b7280', fontWeight: '600', fontSize: 14, marginBottom: 16 },

  // Button Detail
  btnDetail: { backgroundColor: '#8b0000', borderRadius: 40, paddingVertical: 18, paddingHorizontal: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', shadowColor: '#8b0000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.25, shadowRadius: 12, elevation: 5 },
  btnDetailText: { color: 'white', fontWeight: '600', fontSize: 16 },
  btnDetailIcon: { color: 'white', fontSize: 24, fontWeight: '300' },

  // Bottom Nav
  bottomNav: { position: 'absolute', bottom: 20, left: '5%', right: '5%', backgroundColor: '#e6e3e0', height: 65, borderRadius: 40, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  navActive: { backgroundColor: '#fdf2f2', padding: 10, borderRadius: 20 },
  navActiveIcon: { fontSize: 26 },
});

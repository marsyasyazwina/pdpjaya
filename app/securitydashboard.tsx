import { router } from "expo-router";
import React from "react";
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

const classes = Array.from({ length: 12 }, (_, i) => ({
  id: "02-001",
  count: 0,
}));

export default function SecurityDashboard() {
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.replace("/login")}
          >
            <Text style={styles.iconText}>⇦</Text>
          </TouchableOpacity>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconBtn}>
              <Text style={styles.iconText}>🔔</Text>
            </TouchableOpacity>
            <Image
              source={require("../assets/logopdp.png")}
              style={styles.logoImage}
            />
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchWrapper}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            placeholder="Cari Aktivitas...."
            placeholderTextColor="#888"
            style={styles.searchInput}
          />
        </View>

        {/* Grid */}
        <View style={styles.grid}>
          {classes.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.classCard}
              onPress={() => router.push("/securitydetail")}
              activeOpacity={0.8}
            >
              <View>
                <Text style={styles.cardTitle}>Kelas {item.id}</Text>
                <Text style={styles.cardOccupancy}>👤 {item.count} orang</Text>
              </View>
              <Text style={styles.videoIcon}>🎥</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={[styles.navIcon, styles.navActive]}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/securitydetail")}
        >
          <Text style={styles.navIcon}>🖥️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fcfaf6" },
  scroll: { padding: 20, paddingBottom: 100 },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  headerRight: { flexDirection: "row", gap: 15, alignItems: "center" },
  iconBtn: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  iconText: { fontSize: 18 },
  logoImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "white",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },

  // Search
  searchWrapper: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  searchIcon: { fontSize: 18, marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: "#333" },

  // Grid
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 15 },
  classCard: {
    width: (width - 55) / 2,
    backgroundColor: "white",
    padding: 15,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: { fontSize: 14, fontWeight: "700", color: "#333" },
  cardOccupancy: { fontSize: 13, color: "#666", marginTop: 5 },
  videoIcon: { fontSize: 22, color: "#901313" },

  // Bottom Nav
  bottomNav: {
    position: "absolute",
    bottom: 20,
    left: "5%",
    right: "5%",
    backgroundColor: "#f8f5f0",
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 15,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 5,
  },
  navItem: { padding: 4 },
  navIcon: { fontSize: 26, color: "#888" },
  navActive: { color: "#901313" },
});

import { router } from "expo-router";
import React, { useState } from "react";
import {
    Dimensions,
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

const { width } = Dimensions.get("window");

type User = {
  id: number;
  name: string;
  role: string;
};

type StatusState = {
  show: boolean;
  type: "success" | "error";
  message: string;
};

export default function AdminDashboard() {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<"add" | "edit">("add");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "",
  });
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "Budi Admansyah", role: "Admin" },
    { id: 2, name: "Budi Admansyah", role: "Admin" },
    { id: 3, name: "Budi Admansyah", role: "Admin" },
  ]);
  const [status, setStatus] = useState<StatusState>({
    show: false,
    type: "success",
    message: "",
  });

  const triggerStatus = (type: "success" | "error", msg: string) => {
    setStatus({ show: true, type, message: msg });
    setTimeout(() => setStatus((prev) => ({ ...prev, show: false })), 2000);
  };

  const openModal = (type: "add" | "edit") => {
    setModalType(type);
    setFormData({ username: "", password: "", role: "" });
    setShowModal(true);
  };

  const handleSave = () => {
    if (formData.username && formData.password && formData.role) {
      if (modalType === "add") {
        const newUser: User = {
          id: Date.now(),
          name: formData.username,
          role: formData.role === "adm" ? "Admin" : formData.role,
        };
        setUsers([...users, newUser]);
        triggerStatus("success", "Data berhasil ditambahkan");
      } else {
        triggerStatus("success", "Data berhasil diperbarui");
      }
      setTimeout(() => setShowModal(false), 1500);
    } else {
      triggerStatus("error", "Data yang di input tidak sesuai format");
    }
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
    triggerStatus("success", "Data berhasil dihapus");
  };

  const classes = Array.from({ length: 7 }, (_, i) => ({
    id: i,
    name: `Kelas 02-00${i + 1}`,
  }));

  return (
    <View style={styles.container}>
      {/* Status Badge */}
      {status.show && (
        <View style={styles.statusOverlay} pointerEvents="none">
          <View
            style={[
              styles.statusBadge,
              status.type === "success"
                ? styles.badgeSuccess
                : styles.badgeError,
            ]}
          >
            <View
              style={
                status.type === "success"
                  ? styles.badgeIconSuccess
                  : styles.badgeIconError
              }
            >
              <Text style={styles.badgeIconText}>
                {status.type === "success" ? "✓" : "✕"}
              </Text>
            </View>
            <View>
              <Text style={styles.badgeTitle}>
                {status.type === "success" ? "Success" : "Error"}
              </Text>
              <Text style={styles.badgeDesc}>{status.message}</Text>
            </View>
          </View>
        </View>
      )}

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconBtn}>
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
        <View style={styles.searchSection}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            placeholder="Cari Aktivitas...."
            style={styles.searchInput}
            placeholderTextColor="#999"
          />
        </View>

        {/* Class Grid */}
        <View style={styles.classGrid}>
          {classes.map((cls) => (
            <View key={cls.id} style={styles.classCard}>
              <View>
                <Text style={styles.classTitle}>{cls.name}</Text>
                <Text style={styles.classOccupancy}>👤 0 orang</Text>
              </View>
              <TouchableOpacity onPress={() => router.push("/admindetail")}>
                <Text style={styles.camIcon}>🎥</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* User Management */}
        <View style={styles.mgmtContainer}>
          <View style={styles.mgmtHeader}>
            <Text style={styles.mgmtLabel}>Manajemen User</Text>
            <TouchableOpacity
              style={styles.addUserBtn}
              onPress={() => openModal("add")}
            >
              <Text style={styles.addUserText}>+ Add user</Text>
            </TouchableOpacity>
          </View>

          {users.map((user) => (
            <View key={user.id} style={styles.userCard}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userRole}>{user.role}</Text>
              <View style={styles.actionGroup}>
                <TouchableOpacity
                  style={styles.btnAction}
                  onPress={() => openModal("edit")}
                >
                  <Text style={styles.btnActionText}>✏️</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.btnAction, styles.btnDelete]}
                  onPress={() => deleteUser(user.id)}
                >
                  <Text style={styles.btnActionText}>🗑️</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navBtn}>
          <Text style={[styles.navIcon, styles.navActive]}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navBtn}
          onPress={() => router.push("/AdminDetail")}
        >
          <Text style={styles.navIcon}>🖥️</Text>
        </TouchableOpacity>
      </View>

      {/* Modal */}
      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {modalType === "add" ? "Add new user" : "Edit user"}
            </Text>

            <View style={styles.inputGroup}>
              <View style={styles.inputWithIcon}>
                <Text style={styles.inputIconText}>👤</Text>
                <TextInput
                  placeholder="Username"
                  placeholderTextColor="#999"
                  style={styles.modalInput}
                  value={formData.username}
                  onChangeText={(t) =>
                    setFormData({ ...formData, username: t })
                  }
                />
              </View>
              <View style={styles.inputWithIcon}>
                <Text style={styles.inputIconText}>🔒</Text>
                <TextInput
                  placeholder="Password"
                  placeholderTextColor="#999"
                  secureTextEntry
                  style={styles.modalInput}
                  value={formData.password}
                  onChangeText={(t) =>
                    setFormData({ ...formData, password: t })
                  }
                />
              </View>
              <View style={styles.inputWithIcon}>
                <Text style={styles.inputIconText}>🌐</Text>
                <TextInput
                  placeholder="Role (adm, man, sec)"
                  placeholderTextColor="#999"
                  style={styles.modalInput}
                  value={formData.role}
                  onChangeText={(t) => setFormData({ ...formData, role: t })}
                />
              </View>
            </View>

            <TouchableOpacity
              style={styles.btnModalSubmit}
              onPress={handleSave}
            >
              <Text style={styles.btnModalSubmitText}>
                {modalType === "add" ? "Add user" : "Save changes"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowModal(false)}>
              <Text style={styles.btnCloseModal}>Batal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffff" },
  scroll: { padding: 15, paddingBottom: 100 },

  // Status
  statusOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    padding: 15,
    borderRadius: 12,
    minWidth: 200,
  },
  badgeSuccess: { backgroundColor: "rgba(165,61,61,0.9)" },
  badgeError: { backgroundColor: "rgba(165,61,61,0.9)" },
  badgeIconSuccess: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#5294a5",
    justifyContent: "center",
    alignItems: "center",
  },
  badgeIconError: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  badgeIconText: { color: "white", fontWeight: "bold", fontSize: 14 },
  badgeTitle: { color: "white", fontWeight: "bold", fontSize: 14 },
  badgeDesc: { color: "white", fontSize: 11, marginTop: 2 },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  headerRight: { flexDirection: "row", gap: 15, alignItems: "center" },
  iconBtn: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconText: { fontSize: 18 },
  logoImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "white",
  },

  // Search
  searchSection: {
    backgroundColor: "white",
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: { fontSize: 18 },
  searchInput: { flex: 1, fontSize: 14, color: "#333" },

  // Class Grid
  classGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 30,
  },
  classCard: {
    width: (width - 42) / 2,
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  classTitle: { fontSize: 14, fontWeight: "bold", color: "#000" },
  classOccupancy: { fontSize: 12, color: "#666", marginTop: 4 },
  camIcon: { fontSize: 22 },

  // Management
  mgmtContainer: {
    backgroundColor: "#e9eff3",
    borderRadius: 15,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mgmtHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  mgmtLabel: { fontSize: 16, fontWeight: "bold" },
  addUserBtn: {
    backgroundColor: "#901313",
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 25,
  },
  addUserText: { color: "white", fontSize: 12, fontWeight: "bold" },

  // User Card
  userCard: {
    backgroundColor: "white",
    borderRadius: 6,
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  userName: { flex: 1.5, fontSize: 14, fontWeight: "500" },
  userRole: { flex: 1, fontSize: 14, fontWeight: "bold", textAlign: "center" },
  actionGroup: { flexDirection: "row", gap: 8 },
  btnAction: {
    width: 32,
    height: 32,
    backgroundColor: "#901313",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  btnDelete: { backgroundColor: "#901313" },
  btnActionText: { fontSize: 14 },

  // Bottom Nav
  bottomNav: {
    position: "absolute",
    bottom: 20,
    left: "5%",
    right: "5%",
    backgroundColor: "#fdfcf9",
    borderRadius: 40,
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  navBtn: { padding: 5 },
  navIcon: { fontSize: 26, color: "#888" },
  navActive: { color: "#901313" },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#901313",
    width: "85%",
    maxWidth: 350,
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
  },
  modalTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 25,
  },
  inputGroup: { width: "100%", gap: 15, marginBottom: 25 },
  inputWithIcon: {
    backgroundColor: "white",
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 8,
    gap: 10,
  },
  inputIconText: { fontSize: 16 },
  modalInput: { flex: 1, fontSize: 13, color: "#333" },
  btnModalSubmit: {
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginBottom: 10,
  },
  btnModalSubmitText: { color: "#901313", fontWeight: "bold", fontSize: 13 },
  btnCloseModal: { color: "white", fontSize: 13, marginTop: 5 },
});

import {
    Poppins_600SemiBold,
    Poppins_700Bold,
    useFonts,
} from "@expo-google-fonts/poppins";
import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    Dimensions,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const { height } = Dimensions.get("window");

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [fontsLoaded] = useFonts({
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  const handleLogin = () => {
    // TODO: logika login
    console.log("Login:", username, password);
  };

  return (
    <LinearGradient
      colors={["#e00000", "#f2bcbc", "#e00000"]}
      locations={[0, 0.45, 1]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header: Logo + Brand */}
          <View style={styles.header}>
            <View style={styles.logoWrapper}>
              <Image
                source={require("../assets/logopdp.png")}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <Text
              style={[
                styles.brandText,
                fontsLoaded && { fontFamily: "Poppins_600SemiBold" },
              ]}
            >
              Smart classroom energy
            </Text>
          </View>

          {/* Middle: Form */}
          <View style={styles.middle}>
            <Text
              style={[
                styles.loginText,
                fontsLoaded && { fontFamily: "Poppins_600SemiBold" },
              ]}
            >
              Please insert your{"\n"}username and password
            </Text>

            {/* Username */}
            <View style={styles.inputWrapper}>
              <FontAwesome
                name="user"
                size={16}
                color="white"
                style={styles.inputIcon}
              />
              <TextInput
                style={[
                  styles.inputField,
                  fontsLoaded && { fontFamily: "Poppins_600SemiBold" },
                ]}
                placeholder="Username"
                placeholderTextColor="rgba(255,255,255,0.8)"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
              />
            </View>

            {/* Password */}
            <View style={styles.inputWrapper}>
              <FontAwesome
                name="lock"
                size={16}
                color="white"
                style={styles.inputIcon}
              />
              <TextInput
                style={[
                  styles.inputField,
                  fontsLoaded && { fontFamily: "Poppins_600SemiBold" },
                ]}
                placeholder="Password"
                placeholderTextColor="rgba(255,255,255,0.8)"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.loginButtonText,
                  fontsLoaded && { fontFamily: "Poppins_700Bold" },
                ]}
              >
                Login
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    minHeight: height * 0.8,
    paddingHorizontal: 20,
    paddingVertical: 30,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 40,
  },
  logoWrapper: {
    width: 70,
    height: 70,
    backgroundColor: "white",
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  logoImage: {
    width: 45,
    height: 45,
  },
  brandText: {
    color: "white",
    fontWeight: "600",
    fontSize: 18,
    flexShrink: 1,
  },
  middle: {
    flex: 1,
    justifyContent: "center",
  },
  loginText: {
    textAlign: "center",
    color: "white",
    fontWeight: "600",
    fontSize: 20,
    marginBottom: 40,
    lineHeight: 30,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#c90000",
    borderRadius: 35,
    paddingHorizontal: 20,
    marginBottom: 18,
  },
  inputIcon: {
    marginRight: 12,
  },
  inputField: {
    flex: 1,
    paddingVertical: 16,
    color: "white",
    fontSize: 15,
  },
  loginButton: {
    marginTop: 20,
    width: "80%",
    alignSelf: "center",
    backgroundColor: "#e0e0e0",
    borderRadius: 35,
    paddingVertical: 15,
  },
  loginButtonText: {
    textAlign: "center",
    color: "#000",
    fontWeight: "700",
    fontSize: 16,
  },
});

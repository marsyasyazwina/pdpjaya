import { Poppins_600SemiBold, useFonts } from "@expo-google-fonts/poppins";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";

const { width } = Dimensions.get("window");

export default function SplashScreen() {
  const [progress, setProgress] = useState(0);

  const [fontsLoaded] = useFonts({
    Poppins_600SemiBold,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            router.replace("/login");
          }, 500);
          return 100;
        }
        return prev + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <LinearGradient
      colors={["#b30000", "#e74c3c", "#b30000"]}
      locations={[0, 0.5, 1]}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Logo bulat */}
        <View style={styles.logoWrapper}>
          <Image
            source={require("../../assets/logopdp.png")}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        {/* Title */}
        <Text
          style={[
            styles.title,
            fontsLoaded && { fontFamily: "Poppins_600SemiBold" },
          ]}
        >
          Smart Classroom{"\n"}Energy
        </Text>

        {/* Progress Bar */}
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
    width: "90%",
    maxWidth: 400,
  },
  logoWrapper: {
    width: 110,
    height: 110,
    backgroundColor: "white",
    borderRadius: 55,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  logoImage: {
    width: 70,
    height: 70,
  },
  title: {
    fontSize: 26,
    fontWeight: "600",
    color: "white",
    textAlign: "center",
    marginBottom: 25,
  },
  progressBar: {
    width: width * 0.6,
    maxWidth: 250,
    height: 8,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "white",
    borderRadius: 10,
  },
});

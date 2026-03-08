// app/index.tsx
import { View, Text, StyleSheet } from "react-native";
import { Image } from "react-native";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing, Typography } from "@/constants";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    //   Efter 2 sekunder, navigera till welcome screen
    const timer = setTimeout(() => {
      router.replace("/(auth)/welcome");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={Colors.appBackgroundGradient}
      locations={[0, 0.58, 1]}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.95, y: 1 }}
      style={styles.container}
    >
      <Image
        source={require("@/assets/Nyko.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.slogan}>
        {"Built by those who \nstarted where you are."}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  logo: {
    width: 120,
    height: 100,
    marginRight: Spacing.md,
  },
  slogan: {
    fontSize: 16,
    color: Colors.textPrimary,
    textAlign: "left",
  },
});

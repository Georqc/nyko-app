// app/index.tsx
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Image } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing, Typography } from "@/constants";

export default function Index() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={Colors.appBackgroundGradient}
      locations={[0, 0.58, 1]}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.95, y: 1 }}
      style={styles.container}
    >
      <View style={styles.middleContent}>
        <View style={styles.logoSlogan}>
          <Image
            source={require("@/assets/Nyko.png")}
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.slogan}>
            {"Built by those who \nstarted where you are."}
          </Text>
        </View>
      </View>

      <View style={styles.auth}>
        <Text style={styles.policy}>
          By tapping 'Sign in' / 'Create account', you agree to our Terms of
          Service. Learn how we process your data in our Privacy Policy and
          Cookies Policy.
        </Text>

        <TouchableOpacity
          style={styles.createAccount}
          onPress={() => router.push("/(onboarding)/step1")}
        >
          <LinearGradient
            colors={Colors.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.createBtn}
          >
            <Text style={styles.createBtnText}>Create Account</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.replace("/(tabs)/explore")}>
          <Text
            style={styles.signInText}
            onPress={() => router.push("/(tabs)/applications")}
          >
            Sign in
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 40,
    paddingHorizontal: Spacing.onboardingPadding,
  },
  middleContent: {
    flex: 1,
    justifyContent: "center",
  },
  logoSlogan: {
    flexDirection: "row",
    alignItems: "center",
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
  phoneNumberHeader: {
    fontSize: 35,
    color: Colors.textPrimary,
    textAlign: "left",
  },
  auth: {
    alignItems: "center",
    gap: 20,
    paddingBottom: 8,
  },
  policy: {
    fontSize: 13,
    textAlign: "center",
    color: Colors.textPrimary,
  },
  createAccount: {
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 10,
  },
  createBtn: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 20,
    overflow: "hidden",
  },
  createBtnText: {
    color: Colors.buttonText,
    fontSize: 13,
  },
  signInText: {
    color: Colors.buttonText,
  },
});

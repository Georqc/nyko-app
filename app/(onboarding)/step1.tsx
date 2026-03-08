import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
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
            source={require("@/assets/PhoneNumberIcon.png")}
            style={styles.phoneNumberIcon}
            resizeMode="contain"
          />

          <Text style={styles.phoneNumberHeader}>
            {"What's your phone number?"}
          </Text>

          <View style={styles.phoneRow}>
            <View style={styles.countryWrapper}>
              <Image
                source={require("@/assets/flagSweden.webp")}
                style={styles.flag}
              />
              <Text style={styles.countryCode}>+46</Text>
            </View>
            <View style={styles.phoneWrapper}>
              <TextInput
                style={styles.phoneInput}
                keyboardType="phone-pad"
                placeholder="70 864 44 96"
                placeholderTextColor="#aaa"
              />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.auth}>
        <TouchableOpacity
          style={styles.createAccount}
          onPress={() => router.replace("/(onboarding)/step1")}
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
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 20,
  },

  //Phone Verification
  phoneNumberIcon: {
    width: 50,
    height: 50,
  },
  phoneNumberHeader: {
    fontSize: 35,
    color: Colors.textPrimary,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  countryWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.textPrimary,
    paddingBottom: 6,
  },
  flag: {
    width: 22,
    height: 16,
  },

  countryCode: {
    color: Colors.textPrimary,
    fontSize: 18,
  },
  phoneWrapper: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: Colors.textPrimary,
    paddingBottom: 6,
  },
  phoneInput: {
    color: Colors.textPrimary,
    fontSize: 18,
  },
  country: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.textPrimary,
    paddingBottom: 6,
  },

  //Phone Verification

  //Routing
  auth: {
    alignItems: "center",
    gap: 20,
    paddingBottom: 8,
  },
  //Routing

  //Button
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
  //Button
});

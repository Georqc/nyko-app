import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { Image } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing, Typography } from "@/constants";

export default function Index() {
  const router = useRouter();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <LinearGradient
        colors={Colors.appBackgroundGradient}
        locations={[0, 0.58, 1]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.95, y: 1 }}
        style={styles.container}
      >
        <View style={styles.middleContent}>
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
                onSubmitEditing={Keyboard.dismiss}
              />
            </View>
          </View>
        </View>

        <View style={styles.auth}>
          <TouchableOpacity
            style={styles.createAccount}
            onPress={() => router.push("/(onboarding)/step2")}
          >
            <LinearGradient
              colors={Colors.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.createBtn}
            >
              <Image
                source={require("@/assets/chevron-right.png")}
                resizeMode="contain"
              />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </TouchableWithoutFeedback>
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
    alignItems: "flex-end",
    gap: 20,
    paddingBottom: 8,
  },
  //Routing

  //Button
  createAccount: {
    width: 64,
    height: 64,
    borderRadius: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 10,
    overflow: "visible",
  },

  createBtn: {
    flex: 1,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  //Button
});

import { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing, Typography } from "@/constants";
import ProfileIcon from "@/assets/profile-icon-onboarding.svg";
import ChevronRight from "@/assets/chevron-right-onboarding.svg";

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
          <View style={styles.logoTextContent}>
            <ProfileIcon
              width={50}
              height={50}
              color={Colors.textPrimary}
              fill="none"
            />

            <View style={styles.verificationText}>
              <Text style={styles.phoneNumberHeader}>
                {"What's your \nname?"}
              </Text>
            </View>
          </View>

          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="First Name (Required)"
              placeholderTextColor="#aaa"
              onSubmitEditing={Keyboard.dismiss}
            />
          </View>

          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Last Name"
              placeholderTextColor="#aaa"
              onSubmitEditing={Keyboard.dismiss}
            />
          </View>
        </View>

        <View style={styles.auth}>
          <TouchableOpacity
            style={styles.createAccount}
            onPress={() => router.push("/(onboarding)/step4")}
          >
            <LinearGradient
              colors={Colors.buttonGradient}
              locations={[0, 1]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.nextBtn}
            >
              <ChevronRight width={20} height={20} />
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
  logoTextContent: {
    gap: 20,
  },
  verificationText: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 5,
  },
  verificationCode: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  codeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  codeInput: {
    width: 42,
    height: 56,
    borderBottomWidth: 2,
    borderBottomColor: Colors.textPrimary,
    color: Colors.textPrimary,
    fontSize: 28,
    fontWeight: "600",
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
  inputWrapper: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.textPrimary,
    paddingBottom: 6,
  },
  input: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontStyle: "italic",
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

  nextBtn: {
    flex: 1,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  //Button
});

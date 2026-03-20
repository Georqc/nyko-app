import { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
  NativeSyntheticEvent,
  TextInputKeyPressEvent,
} from "react-native";
import { Image } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing, Typography } from "@/constants";

export default function Index() {
  const router = useRouter();

  const [code, setCode] = useState(["", "", "", "", "", ""]);

  const inputRefs = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    const digit = text.replace(/[^0-9]/g, "").slice(-1);

    const newCode = [...code];
    newCode[index] = digit;
    setCode(newCode);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (index === 5 && digit) {
      Keyboard.dismiss();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key !== "Backspace") return;

    const newCode = [...code];

    if (code[index] !== "") {
      newCode[index] = "";
      setCode(newCode);
      return;
    }

    if (index > 0) {
      newCode[index - 1] = "";
      setCode(newCode);
      inputRefs.current[index - 1]?.focus();
    }
  };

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
            <Image
              source={require("@/assets/shield-check.png")}
              style={styles.phoneNumberIcon}
              resizeMode="contain"
            />

            <View style={styles.verificationText}>
              <Text style={styles.phoneNumberHeader}>
                {"Enter your verification code"}
              </Text>

              <Text style={styles.verificationCode}>Sent to 070-864 44 96</Text>
            </View>
          </View>

          <View style={styles.codeRow}>
            {code.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputRefs.current[index] = ref;
                }}
                style={styles.codeInput}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={({ nativeEvent }) =>
                  handleKeyPress(nativeEvent.key, index)
                }
                keyboardType="number-pad"
                maxLength={1}
                textAlign="center"
                selectionColor={Colors.textPrimary}
                placeholder=""
                placeholderTextColor={"#aaa"}
              />
            ))}
          </View>
          <Text style={styles.missedCode}>Didn't get a code?</Text>
        </View>

        <View style={styles.auth}>
          <TouchableOpacity
            style={styles.createAccount}
            onPress={() => router.push("/(onboarding)/step3")}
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
  missedCode: {
    fontSize: 10,
    color: Colors.textSecondary,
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

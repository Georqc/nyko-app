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
import { Image } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing, Typography } from "@/constants";
import AreaOfInterestIcon from "@/assets/area-interest-icon-onboarding.svg";
import ChevronRight from "@/assets/chevron-right-onboarding.svg";

export default function Index() {
  const router = useRouter();

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const studyOptions = [
    "React",
    "TypeScript",
    "JavaScript",
    "Java",
    "C#",
    "Kubernets",
    "C++",
  ];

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
            <AreaOfInterestIcon
              width={50}
              height={50}
              color={Colors.textPrimary}
              fill="none"
            />

            <Text style={styles.headerText}>
              What area interests you the most?
            </Text>
          </View>

          <View style={styles.dropdownWrapper}>
            <TouchableOpacity
              style={styles.input}
              onPress={() => setDropdownVisible(!dropdownVisible)}
            >
              <Text
                style={{
                  color: selectedOptions.length
                    ? Colors.textPrimary
                    : Colors.textPrimary + "50",
                  fontSize: 25, // Öka fontstorlek för valda alternativ
                }}
              >
                {selectedOptions.length
                  ? selectedOptions.join(" • ")
                  : "Select Stack(s)"}
              </Text>

              <Image
                source={require("@/assets/chevron-down.png")}
                resizeMode="contain"
                style={styles.chevronDown}
              />
            </TouchableOpacity>

            {dropdownVisible && (
              <View style={styles.dropdown}>
                {studyOptions.map((option, index) => {
                  const isSelected = selectedOptions.includes(option);
                  const isLastOption = index === studyOptions.length - 1;

                  return (
                    <TouchableOpacity
                      key={option}
                      onPress={() => {
                        if (isSelected) {
                          setSelectedOptions(
                            selectedOptions.filter((o) => o !== option),
                          );
                        } else {
                          setSelectedOptions([...selectedOptions, option]);
                        }
                      }}
                    >
                      <View
                        style={[
                          styles.dropdownOptions,
                          isLastOption && { borderBottomWidth: 0 },
                        ]}
                      >
                        <Text style={styles.pickedOptions}>{option}</Text>
                        {isSelected && (
                          <Text style={styles.checkOption}>✓</Text>
                        )}
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
          </View>
          <Text style={styles.changeOptionInfo}>
            You can always change your options later.
          </Text>
        </View>

        <View style={styles.auth}>
          <TouchableOpacity
            style={styles.onboardingBtn}
            onPress={() => router.push("/(onboarding)/step6")}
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

  //Header & Icon
  compassIcon: {
    width: 50,
    height: 50,
  },
  headerText: {
    fontSize: 35,
    color: Colors.textPrimary,
  },
  //Header & Icon

  // Input Field
  dropdownWrapper: {
    gap: 5,
  },
  input: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "auto",
    borderBottomWidth: 1,
    borderBottomColor: Colors.textPrimary,
    paddingVertical: 10,
  },
  chevronDown: {
    tintColor: Colors.textPrimary,
    opacity: 0.5,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: Colors.surface,
    borderRadius: 12,
    marginTop: 4,
    padding: 20,
    backgroundColor: Colors.cardBackground,
    gap: 15,
  },
  dropdownOptions: {
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    paddingBottom: 10,
  },
  pickedOptions: {
    fontSize: 16,
    color: Colors.textSecondary,
    flexDirection: "row",
  },
  checkOption: {
    color: Colors.textPrimary,
  },
  changeOptionInfo: {
    fontSize: 10,
    color: Colors.textPrimary,
  },
  // Input Field

  //Routing
  auth: {
    alignItems: "flex-end",
    gap: 20,
    paddingBottom: 8,
  },
  //Routing

  //Button
  onboardingBtn: {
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

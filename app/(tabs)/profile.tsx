import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing } from "@/constants";
import GradientCard from "../components/GradientCard";

// SVG imports
import EditIcon from "@/assets/pencil_edit_icon.svg";
import { useState } from "react";

export default function Profile() {
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);

  const aboutMe =
    "My name is George Saad, and while my official title is System Developer. \n\nI like to think of myself as a professional problem solver. I bring diverse experience from industries such as retail, restaurants, security, and logistics.\n\nMy educational background includes programs like Network Engineering and my current studies in System Development at University West. \n\nThese have strengthened my skills in Java, C#, PHP, front-end development, mobile applications, and areas like data structures, testing, debugging, and database management.";

  const readLess =
    aboutMe.length > 500 ? aboutMe.slice(0, 500) + "..." : aboutMe;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <LinearGradient
        colors={Colors.appBackgroundGradient}
        locations={[0, 0.58, 1]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.95, y: 1 }}
        style={styles.container}
      >
        <View style={styles.middleContent}>
          <View style={styles.screenContent}>
            <ScrollView contentContainerStyle={{ gap: 15, paddingBottom: 100 }}>
              {/* PROFILE IMAGE AND INFORMATION */}
              <View style={styles.profileContainer}>
                <Image
                  style={{ width: 80, height: 80 }}
                  source={require("@/assets/GSIcon.png")}
                />
                <View style={styles.profileEdit}>
                  <View style={styles.profileInfo}>
                    <Text style={styles.profileName}>George Saad</Text>
                    <Text style={styles.profileCourse}>
                      Computer Science Student
                    </Text>
                    <Text style={styles.profileText}>Trollhättan</Text>
                    <Text style={styles.profileText}>
                      Availabe for internships Fall 2026
                    </Text>
                  </View>
                  <EditIcon style={{ width: 50, height: 50 }} />
                </View>
              </View>

              {/* ABOUT ME CARD */}
              <GradientCard>
                <Text style={styles.aboutTitle}>About me</Text>
                <Text style={styles.description}>
                  {isAboutExpanded ? aboutMe : readLess}
                </Text>

                <TouchableOpacity
                  onPress={() => setIsAboutExpanded(!isAboutExpanded)}
                >
                  <Text style={styles.readDescriptionText}>
                    {isAboutExpanded ? "Read less" : "Read more"}
                  </Text>
                </TouchableOpacity>
              </GradientCard>

              {/* RESUME CARD */}

              {/* COVER LETTER CARD */}

              {/* EDUCATION CARD */}

              {/* PROJECTS CARD */}

              {/* SKILLS CARD */}

              {/* EXPERIENCE CARD */}
            </ScrollView>
          </View>
        </View>
      </LinearGradient>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  middleContent: {
    flex: 1,
    flexDirection: "column",
    alignContent: "center",
    justifyContent: "center",
  },
  screenContent: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: Spacing.screenPadding,
  },
  profileContainer: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  profileEdit: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
  },
  profileInfo: {
    gap: 5,
  },
  profileName: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.textPrimary,
  },
  profileCourse: {
    fontSize: 13,
    fontWeight: "500",
    color: Colors.textSecondary,
  },
  profileText: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  aboutTitle: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: "600",
  },
  description: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  readDescriptionText: {
    color: Colors.textMuted,
    borderBottomWidth: 1,
    borderBottomColor: Colors.textMuted,
    paddingBottom: 1,
    alignSelf: "flex-start",
  },
});

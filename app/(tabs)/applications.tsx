import { useState } from "react";
import { mockJobs } from "@/data/mockJobs";
import { navItems } from "@/data/navItems";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { Image } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { Colors, Spacing } from "@/constants";

// SVG imports
import ArrowReturnLeft from "@/assets/arrow-return-left-icon.svg";
import SuitcaseIcon from "@/assets/suitcase-icon-chip.svg";
import GeoIcon from "@/assets/geo-icon-chip.svg";
import StarsIcon from "@/assets/stars-icon-skills.svg";
import PiggyBankIcon from "@/assets/piggy-bank-icon-compensation.svg";
import XIcon from "@/assets/x-lg-icon.svg";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  season: string;
  type: string;
  description: string;
  requirements: string[];
  salary: string;
  benefits: string[];
}

export default function Index() {
  const router = useRouter();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [appliedJobs, setAppliedJobs] = useState<Job[]>([]);

  const currentJobs = mockJobs[currentIndex];

  if (!currentJobs) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: Colors.textPrimary }}>Inga fler jobb!</Text>
      </View>
    );
  }

  const handleApply = () => {
    setAppliedJobs([...appliedJobs, currentJobs]);
    setCurrentIndex(currentIndex + 1);
  };

  const handleSkip = () => {
    setCurrentIndex(currentIndex + 1);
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
          <View style={styles.companyWrapper}>
            <View style={styles.companyTitle}>
              <View style={styles.leftRow}>
                <Image
                  source={require("@/assets/spotify-icon.png")}
                  style={styles.jobIcon}
                  resizeMode="contain"
                />
                <View style={styles.companyHeader}>
                  <Text style={styles.jobTitle}>
                    {currentJobs.title || "Job not found"}
                  </Text>
                  <Text style={styles.companyName}>
                    {currentJobs.company || "Company not found"}
                  </Text>
                </View>
              </View>

              <ArrowReturnLeft
                width={20}
                height={20}
                color={Colors.iconAccent}
              />
            </View>

            <View style={styles.chipsContainer}>
              <BlurView intensity={30} tint="dark" style={styles.chip}>
                <SuitcaseIcon
                  width={12}
                  height={12}
                  color={Colors.iconSecondary}
                />
                <Text style={styles.chipText}>
                  {currentJobs.season || "Season not found"}
                </Text>
              </BlurView>

              <BlurView intensity={30} tint="dark" style={styles.chip}>
                <GeoIcon width={12} height={12} color={Colors.iconSecondary} />
                <Text style={styles.chipText}>
                  {currentJobs.location || "Location not found"}
                </Text>
              </BlurView>
            </View>
          </View>

          <View style={styles.aboutContainer}>
            <Text style={styles.aboutTitle}>About the job</Text>
            <Text style={styles.description}>
              {currentJobs.description || "Description not found"}
            </Text>
            <TouchableOpacity>
              <Text style={styles.readDescriptionText}>Read more</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.requirementsSection}>
            <View style={styles.sectionHeader}>
              <StarsIcon width={16} height={16} color={Colors.iconAccent} />
              <Text style={styles.sectionTitle}>Skills</Text>
            </View>

            <View style={styles.chipsContainer}>
              {currentJobs.requirements.map((requirement, index) => (
                <BlurView
                  key={index}
                  intensity={30}
                  tint="dark"
                  style={styles.chip}
                >
                  <Text style={styles.chipText}>{requirement}</Text>
                </BlurView>
              ))}
            </View>
          </View>

          <View style={styles.compensationSection}>
            <View style={styles.sectionHeader}>
              <PiggyBankIcon width={16} height={16} color={Colors.iconAccent} />
              <Text style={styles.sectionTitle}>Compensation</Text>
            </View>
            <Text style={styles.salaryText}>{currentJobs.salary}</Text>
          </View>

          <View style={styles.compensationSection}>
            <View style={styles.sectionHeader}>
              <PiggyBankIcon width={16} height={16} color={Colors.iconAccent} />
              <Text style={styles.sectionTitle}>Benefits</Text>
            </View>

            <View style={styles.chipsContainer}>
              {currentJobs.benefits.map((benefit, index) => (
                <BlurView
                  key={index}
                  intensity={30}
                  tint="dark"
                  style={styles.chip}
                >
                  <Text style={styles.chipText}>{benefit}</Text>
                </BlurView>
              ))}
            </View>
          </View>

          <View style={styles.actionBtn}>
            <TouchableOpacity style={styles.denyBtn} onPress={handleSkip}>
              <XIcon width={14} height={14} color={Colors.textSecondary} />
              <Text style={styles.denyText}>Not for me</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
              <LinearGradient
                colors={Colors.buttonGradient}
                locations={[0, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.btnColor}
              >
                <Text style={styles.btnText}>Apply</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.navContainer}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity
                key={item.key}
                onPress={() => router.push(item.route as any)}
              >
                <View style={styles.navTabs}>
                  <Icon width={25} height={23} color={Colors.iconPrimary} />
                  <Text style={styles.navLabel}>{item.label}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </LinearGradient>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 40,
    paddingBottom: 20,
    paddingHorizontal: Spacing.screenPadding,
  },
  middleContent: {
    flex: 1,
    gap: 20,
  },

  //Job Post
  companyWrapper: {
    gap: 10,
  },
  companyTitle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  jobIcon: {
    width: 40,
    height: 35,
  },
  companyHeader: {
    gap: 5,
  },
  jobTitle: {
    fontSize: 15,
    color: Colors.textPrimary,
  },
  companyName: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  chipsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: Colors.chipBackground, // rgba(34, 26, 61, 0.20)
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.chipBorder, // rgba(124, 58, 237, 0.25)
  },
  chipText: {
    fontSize: 13,
    color: Colors.chipText, // #C4B5FD
  },
  //Job Post

  //About Job
  aboutContainer: {
    width: "100%",
    backgroundColor: Colors.cardBackground,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.surface,
    padding: 15,
    gap: 10,
  },
  aboutTitle: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: "semibold",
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

  //About Job

  //Skills - Compensation - Benefits
  requirementsSection: {
    gap: 5,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontWeight: "medium",
    fontSize: 13,
  },
  compensationSection: {
    gap: 5,
  },
  salaryText: {
    color: Colors.textTertiary,
    fontSize: 13,
  },

  //Skills

  //Routing
  auth: {
    alignItems: "flex-end",
    gap: 20,
    paddingBottom: 8,
  },
  //Routing

  //Button
  actionBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 40,
  },

  denyBtn: {
    flexDirection: "row",
    gap: 5,
    width: 102,
    height: 32,
    borderRadius: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    overflow: "visible",
    justifyContent: "center",
    alignItems: "center",
    color: Colors.buttonDeny,
  },
  denyText: {
    color: Colors.textSecondary,
    fontWeight: "300",
    fontSize: 13,
  },

  applyBtn: {
    width: 102,
    height: 32,
    borderRadius: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 10,
    overflow: "visible",
  },

  btnColor: {
    flex: 1,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  btnText: {
    color: Colors.textPrimary,
    fontWeight: "300",
    fontSize: 13,
  },
  //Button

  //Nav
  navContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  navTabs: {
    width: 75,
    alignItems: "center",
    gap: 5,
  },
  navLabel: {
    color: Colors.textPrimary,
    fontSize: 13,
    marginTop: 2,
  },
  navIcons: {
    width: 25,
    height: 23,
    tintColor: Colors.iconPrimary,
  },
  //Nav
});

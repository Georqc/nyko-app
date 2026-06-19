import { useState, useRef } from "react";
import { mockJobs } from "@/data/mockJobs";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useJobs } from "../context/JobContext";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { Colors, Spacing } from "@/constants";
import FilterSheet from "@/app/components/FilterSheet";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BottomSheet from "@gorhom/bottom-sheet";

// SVG imports
import ArrowReturnLeft from "@/assets/arrow-return-left-icon.svg";
import SuitcaseIcon from "@/assets/suitcase-icon-chip.svg";
import GeoIcon from "@/assets/geo-icon-chip.svg";
import StarsIcon from "@/assets/stars-icon-skills.svg";
import PiggyBankIcon from "@/assets/piggy-bank-icon-compensation.svg";
import XIcon from "@/assets/x-lg-icon.svg";
import CheckIcon from "@/assets/check-icon-skills.svg";
import SlidersIcon from "@/assets/sliders-icon-filter.svg";
import CalendarIcon from "@/assets/calendar-icon-chip.svg";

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
  const { bottom } = useSafeAreaInsets();

  const [currentIndex, setCurrentIndex] = useState(0);
  const { addAppliedJob } = useJobs();
  const [skippedJobs, setSkippedJobs] = useState<Job[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  const filterSheetRef = useRef<BottomSheet>(null);
  const [selectedFilters, setSelectedFilters] = useState<
    Record<number, string[]>
  >({});

  const currentJobs = mockJobs[currentIndex];
  const CurrentJobIcon = currentJobs?.icon;

  const handleApply = () => {
    addAppliedJob(currentJobs);
    setCurrentIndex(currentIndex + 1);
  };

  const handleSkip = () => {
    setSkippedJobs([...skippedJobs, currentJobs]);
    setCurrentIndex(currentIndex + 1);
  };

  const handleUndo = () => {
    if (skippedJobs.length === 0) return;
    setCurrentIndex(currentIndex - 1);
    setSkippedJobs(skippedJobs.slice(0, -1));
  };

  const description = currentJobs?.description || "Description not found";

  const readLess =
    description.length > 500 ? description.slice(0, 500) + "..." : description;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <LinearGradient
        colors={Colors.appBackgroundGradient}
        locations={[0, 0.58, 1]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.95, y: 1 }}
        style={styles.container}
      >
        {!currentJobs ? (
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <View style={styles.emptyJob}>
              <Text style={styles.noJobs}>You&apos;re all caught up!</Text>
              <Text style={styles.noJobDescription}>
                You&apos;re applied to all available jobs.
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.screenContent}>
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={[
                styles.scrollContent,
                { paddingBottom: 110 + bottom },
              ]}
              showsVerticalScrollIndicator={false}
            >
              <TouchableOpacity
                onPress={() => filterSheetRef.current?.expand()}
              >
                <SlidersIcon width={20} height={20} color={Colors.iconAccent} />
              </TouchableOpacity>

              <View style={styles.companyWrapper}>
                <View style={styles.companyTitle}>
                  <View style={styles.leftRow}>
                    <View style={styles.jobIconContainer}>
                      {CurrentJobIcon && (
                        <CurrentJobIcon
                          width={40}
                          height={35}
                          preserveAspectRatio="xMidYMid meet"
                        />
                      )}
                    </View>

                    {/* COMPANY TITLE */}
                    <View style={styles.companyHeader}>
                      <Text style={styles.jobTitle}>
                        {currentJobs.title || "Job not found"}
                      </Text>
                      <Text style={styles.companyName}>
                        {currentJobs.company || "Company not found"}
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    onPress={handleUndo}
                    disabled={skippedJobs.length === 0}
                    style={{ opacity: skippedJobs.length === 0 ? 0.3 : 1 }}
                  >
                    <ArrowReturnLeft
                      width={20}
                      height={20}
                      color={Colors.iconAccent}
                    />
                  </TouchableOpacity>
                </View>

                {/* COMPANY INFORMATION */}
                <View style={styles.chipsContainer}>
                  <LinearGradient
                    colors={[
                      "rgba(255, 255, 255, 0.12)",
                      "rgba(124, 58, 237, 0.20)",
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.chipGradientBorder}
                  >
                    <BlurView
                      intensity={20}
                      tint="dark"
                      style={styles.chipInner}
                    >
                      <SuitcaseIcon
                        width={12}
                        height={12}
                        color={Colors.iconSecondary}
                      />
                      <Text style={styles.chipText}>
                        {currentJobs.type || "Location not found"}
                      </Text>
                    </BlurView>
                  </LinearGradient>

                  <LinearGradient
                    colors={[
                      "rgba(255, 255, 255, 0.12)",
                      "rgba(124, 58, 237, 0.20)",
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.chipGradientBorder}
                  >
                    <BlurView
                      intensity={20}
                      tint="dark"
                      style={styles.chipInner}
                    >
                      <CalendarIcon
                        width={12}
                        height={12}
                        color={Colors.iconSecondary}
                      />
                      <Text style={styles.chipText}>
                        {currentJobs.season || "Season not found"}
                      </Text>
                    </BlurView>
                  </LinearGradient>

                  <LinearGradient
                    colors={[
                      "rgba(255, 255, 255, 0.12)",
                      "rgba(124, 58, 237, 0.20)",
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.chipGradientBorder}
                  >
                    <BlurView
                      intensity={20}
                      tint="dark"
                      style={styles.chipInner}
                    >
                      <GeoIcon
                        width={12}
                        height={12}
                        color={Colors.iconSecondary}
                      />
                      <Text style={styles.chipText}>
                        {currentJobs.location || "Location not found"}
                      </Text>
                    </BlurView>
                  </LinearGradient>
                </View>
              </View>

              <LinearGradient
                colors={[
                  "rgba(255, 255, 255, 0.12)",
                  "rgba(124, 58, 237, 0.20)",
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.aboutGradientBorder}
              >
                <View style={styles.aboutContainer}>
                  <Text style={styles.aboutTitle}>About the job</Text>
                  <Text style={styles.description}>
                    {isExpanded ? description : readLess}
                  </Text>
                  {description.length > 500 && (
                    <TouchableOpacity
                      onPress={() => setIsExpanded(!isExpanded)}
                    >
                      <Text style={styles.readDescriptionText}>
                        {isExpanded ? "Read less" : "Read more"}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </LinearGradient>

              <View style={styles.requirementsSection}>
                <View style={styles.sectionHeader}>
                  <StarsIcon width={16} height={16} color={Colors.iconAccent} />
                  <Text style={styles.sectionTitle}>Skills</Text>
                </View>
                <View style={styles.chipsContainer}>
                  {currentJobs.requirements.map((requirement, index) => (
                    <LinearGradient
                      key={index}
                      colors={[
                        "rgba(255, 255, 255, 0.12)",
                        "rgba(124, 58, 237, 0.20)",
                      ]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.chipGradientBorder}
                    >
                      <BlurView
                        intensity={20}
                        tint="dark"
                        style={styles.chipInner}
                      >
                        <Text style={styles.chipText}>{requirement}</Text>
                      </BlurView>
                    </LinearGradient>
                  ))}
                </View>
              </View>

              <View style={styles.compensationSection}>
                <View style={styles.sectionHeader}>
                  <PiggyBankIcon
                    width={16}
                    height={16}
                    color={Colors.iconAccent}
                  />
                  <Text style={styles.sectionTitle}>Compensation</Text>
                </View>
                <Text style={styles.salaryText}>{currentJobs.salary}</Text>
              </View>

              <View style={styles.compensationSection}>
                <View style={styles.sectionHeader}>
                  <CheckIcon width={16} height={16} color={Colors.iconAccent} />
                  <Text style={styles.sectionTitle}>Benefits</Text>
                </View>
                <View style={styles.chipsContainer}>
                  {currentJobs.benefits.map((benefit, index) => (
                    <LinearGradient
                      key={index}
                      colors={[
                        "rgba(255, 255, 255, 0.12)",
                        "rgba(124, 58, 237, 0.20)",
                      ]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.chipGradientBorder}
                    >
                      <BlurView
                        intensity={20}
                        tint="dark"
                        style={styles.chipInner}
                      >
                        <Text style={styles.chipText}>{benefit}</Text>
                      </BlurView>
                    </LinearGradient>
                  ))}
                </View>
              </View>

              <View style={styles.actionBtn}>
                <TouchableOpacity
                  style={styles.denyBtnOuter}
                  onPress={handleSkip}
                >
                  <BlurView
                    intensity={20}
                    tint="dark"
                    style={styles.denyBtnInner}
                  >
                    <XIcon
                      width={14}
                      height={14}
                      color={Colors.textSecondary}
                    />
                    <Text style={styles.denyText}>Not for me</Text>
                  </BlurView>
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
            </ScrollView>
          </View>
        )}

        <FilterSheet
          ref={filterSheetRef}
          selectedFilters={selectedFilters}
          onFilterChange={setSelectedFilters}
        />
      </LinearGradient>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  screenContent: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: Spacing.screenPadding,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    gap: 20,
  },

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
  jobIconContainer: {
    width: 40,
    height: 35,
    justifyContent: "center",
    alignItems: "center",
    overflow: "visible",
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
    flexWrap: "wrap",
    gap: 8,
  },
  chipGradientBorder: {
    borderRadius: 999,
    padding: 1,
    overflow: "hidden",
  },
  chipInner: {
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "rgba(34, 26, 61, 0.55)",
    overflow: "hidden",
  },
  chipText: {
    fontSize: 13,
    color: Colors.chipText,
  },

  aboutGradientBorder: {
    borderRadius: 20,
    padding: 1,
    overflow: "hidden",
  },
  aboutContainer: {
    width: "100%",
    backgroundColor: Colors.cardBackgroundLight,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.surface,
    padding: 15,
    gap: 10,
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
    fontWeight: "500",
    fontSize: 13,
  },
  compensationSection: {
    gap: 5,
  },
  salaryText: {
    color: Colors.textTertiary,
    fontSize: 13,
  },

  actionBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 40,
    paddingVertical: 15,
  },
  denyBtnOuter: {
    width: 102,
    height: 32,
    borderRadius: 999,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    borderWidth: 1,
    borderColor: Colors.buttonBorderDeny,
    backgroundColor: Colors.buttonDeny,
    opacity: 0.5,
  },
  denyBtnInner: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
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

  emptyJob: {
    gap: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  noJobs: {
    color: Colors.textPrimary,
    fontSize: 22,
    fontWeight: "600",
  },
  noJobDescription: {
    color: Colors.textTertiary,
    fontSize: 15,
    fontWeight: 500,
  },
});

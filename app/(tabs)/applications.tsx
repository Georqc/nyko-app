import { useJobs } from "../context/JobContext";
import { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing } from "@/constants";
import { BlurView } from "expo-blur";

// SVG imports
import PiggyBankIcon from "@/assets/piggy-bank-icon-compensation.svg";
import CheckIcon from "@/assets/check-icon-skills.svg";
import StarsIcon from "@/assets/stars-icon-skills.svg";
import SuitcaseIcon from "@/assets/suitcase-icon-chip.svg";
import CalendarIcon from "@/assets/calendar-icon-chip.svg";
import GeoIcon from "@/assets/geo-icon-chip.svg";

export default function Applications() {
  const { appliedJobs } = useJobs();

  const [expandedJobId, setExpandedJobId] = useState<number | string | null>(
    null,
  );

  const [isAboutExpanded, setIsAboutExpanded] = useState<
    number | string | null
  >(null);

  const [jobStatuses, setJobStatuses] = useState<Record<number, string>>({});
  const applicationStatuses = ["Applied", "Interview", "Offer"];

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
          {appliedJobs.length === 0 ? (
            <View style={styles.emptyJob}>
              <Text style={styles.noJobs}>You&apos;re all caught up!</Text>
              <Text style={styles.noJobDescription}>
                You&apos;ve applied to all available jobs.
              </Text>
            </View>
          ) : (
            <View style={styles.screenContent}>
              <ScrollView
                contentContainerStyle={{ gap: 15, paddingBottom: 100 }}
              >
                {appliedJobs.map((job) => {
                  const Icon = job.icon;

                  const isExpanded = expandedJobId === job.id;
                  const isDescriptionExpanded = isAboutExpanded === job.id;

                  const readLess =
                    job.description.length > 500
                      ? job.description.slice(0, 500).trimEnd() + "..."
                      : job.description;

                  return (
                    <LinearGradient
                      key={job.id}
                      colors={[
                        "rgba(255, 255, 255, 0.12)",
                        "rgba(124, 58, 237, 0.20)",
                      ]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.jobGradientBorder}
                    >
                      <TouchableOpacity
                        onPress={() =>
                          setExpandedJobId(isExpanded ? null : job.id)
                        }
                      >
                        <View style={styles.jobContainer}>
                          <View style={styles.companyTitle}>
                            <View style={styles.leftRow}>
                              <Icon width={40} height={35} />

                              <View style={styles.companyHeader}>
                                <Text style={styles.jobTitle}>
                                  {job.title || "Job not found"}
                                </Text>

                                <Text style={styles.companyName}>
                                  {job.company || "Company not found"}
                                </Text>
                              </View>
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
                                    {job.type || "Location not found"}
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
                                    {job.season || "Season not found"}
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
                                    {job.location || "Location not found"}
                                  </Text>
                                </BlurView>
                              </LinearGradient>

                              {isExpanded && (
                                <>
                                  {/* ABOUT ROLE TEXT */}
                                  <View style={{ gap: 10 }}>
                                    <Text style={styles.aboutTitle}>
                                      About the job
                                    </Text>

                                    <Text style={styles.description}>
                                      {isAboutExpanded
                                        ? job.description
                                        : readLess}
                                    </Text>

                                    <TouchableOpacity
                                      onPress={() => {
                                        setIsAboutExpanded(
                                          isAboutExpanded ? null : job.id,
                                        );
                                      }}
                                    >
                                      <Text style={styles.readDescriptionText}>
                                        {isAboutExpanded
                                          ? "Read less"
                                          : "Read more"}
                                      </Text>
                                    </TouchableOpacity>
                                  </View>

                                  {/* SKILLS SECTION */}
                                  <View style={styles.requirementsSection}>
                                    <View style={styles.sectionHeader}>
                                      <StarsIcon
                                        width={16}
                                        height={16}
                                        color={Colors.iconAccent}
                                      />
                                      <Text style={styles.sectionTitle}>
                                        Skills
                                      </Text>
                                    </View>

                                    <View style={styles.chipsContainer}>
                                      {job.requirements.map(
                                        (requirement, index) => (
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
                                              <Text style={styles.chipText}>
                                                {requirement}
                                              </Text>
                                            </BlurView>
                                          </LinearGradient>
                                        ),
                                      )}
                                    </View>
                                  </View>

                                  {/* COMPENSATION SECTION */}
                                  <View style={styles.compensationSection}>
                                    <View style={styles.sectionHeader}>
                                      <PiggyBankIcon
                                        width={16}
                                        height={16}
                                        color={Colors.iconAccent}
                                      />
                                      <Text style={styles.sectionTitle}>
                                        Compensation
                                      </Text>
                                    </View>

                                    <Text style={styles.salaryText}>
                                      {job.salary}
                                    </Text>
                                  </View>

                                  {/* BENEFITS SECTION */}
                                  <View style={styles.compensationSection}>
                                    <View style={styles.sectionHeader}>
                                      <CheckIcon
                                        width={16}
                                        height={16}
                                        color={Colors.iconAccent}
                                      />
                                      <Text style={styles.sectionTitle}>
                                        Benefits
                                      </Text>
                                    </View>

                                    <View style={styles.chipsContainer}>
                                      {job.benefits.map((benefit, index) => (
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
                                            <Text style={styles.chipText}>
                                              {benefit}
                                            </Text>
                                          </BlurView>
                                        </LinearGradient>
                                      ))}
                                    </View>
                                  </View>

                                  {/* APPLICATION STATUS SECTION */}
                                  <View style={styles.statusSection}>
                                    <Text style={styles.applicationStatusText}>
                                      Application Status
                                    </Text>
                                    <View style={styles.chipsContainer}>
                                      {applicationStatuses.map(
                                        (status, index) => {
                                          const currentStatus =
                                            jobStatuses[job.id] || "Applied";

                                          const isActive =
                                            currentStatus === status;

                                          return (
                                            <View
                                              key={status}
                                              style={{
                                                flexDirection: "row",
                                                alignItems: "center",
                                                gap: 5,
                                              }}
                                            >
                                              <TouchableOpacity
                                                onPress={() =>
                                                  setJobStatuses((prev) => ({
                                                    ...prev,
                                                    [job.id]: status,
                                                  }))
                                                }
                                              >
                                                <LinearGradient
                                                  colors={
                                                    isActive
                                                      ? [
                                                          "rgba(124, 58, 237, 0.85)",
                                                          "rgba(124, 58, 237, 0.45)",
                                                        ]
                                                      : [
                                                          "rgba(255, 255, 255, 0.25)",
                                                          "rgba(124, 58, 237, 0.20)",
                                                        ]
                                                  }
                                                  start={{ x: 0, y: 0 }}
                                                  end={{ x: 1, y: 1 }}
                                                  style={
                                                    styles.chipGradientBorder
                                                  }
                                                >
                                                  <BlurView
                                                    intensity={20}
                                                    tint="dark"
                                                    style={[
                                                      styles.chipInner,
                                                      isActive &&
                                                        styles.chipInnerActive,
                                                    ]}
                                                  >
                                                    <Text
                                                      style={styles.chipText}
                                                    >
                                                      {status}
                                                    </Text>
                                                  </BlurView>
                                                </LinearGradient>
                                              </TouchableOpacity>
                                              {index <
                                                applicationStatuses.length -
                                                  1 && (
                                                <Text
                                                  style={{
                                                    color: Colors.filterIcon,
                                                  }}
                                                >
                                                  →
                                                </Text>
                                              )}
                                            </View>
                                          );
                                        },
                                      )}
                                    </View>
                                  </View>
                                </>
                              )}
                            </View>
                          </View>
                        </View>
                      </TouchableOpacity>
                    </LinearGradient>
                  );
                })}
              </ScrollView>
            </View>
          )}
        </View>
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
  middleContent: {
    flex: 1,
    flexDirection: "column",
    alignContent: "center",
    justifyContent: "center",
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
  jobGradientBorder: {
    borderRadius: 20,
    padding: 1,
    overflow: "hidden",
  },
  jobContainer: {
    width: "100%",
    backgroundColor: Colors.cardBackgroundLight,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.surface,
    padding: 15,
    gap: 20,
  },
  companyTitle: {
    flexDirection: "column",
    alignItems: "flex-start",
    width: "100%",
    gap: 10,
  },
  aboutTitle: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: "600",
  },
  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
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
  jobCards: {
    alignItems: "center",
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
  chipInnerActive: {
    backgroundColor: "rgba(124, 58, 237, 0.65)",
  },
  chipText: {
    fontSize: 13,
    color: Colors.chipText,
  },
  compensationSection: {
    gap: 5,
  },
  salaryText: {
    color: Colors.textTertiary,
    fontSize: 13,
  },
  statusSection: {
    gap: 10,
  },
  applicationStatusText: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: 600,
  },
});

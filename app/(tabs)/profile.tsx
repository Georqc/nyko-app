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
import { BlurView } from "expo-blur";

import { Colors, Spacing } from "@/constants";
import GradientCard from "../components/GradientCard";
import { mockUser } from "@/data/mockUser";

import { useState } from "react";
import * as DocumentPicker from "expo-document-picker";

// SVG imports
import EditIcon from "@/assets/pencil_edit_icon.svg";

type UploadedDocument = {
  fileName: string;
  uri: string;
  mimeType?: string;
  size?: number;
};

export default function Profile() {
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    null,
  );

  //State for uploading Resume and Cover Letter
  const [resumeFile, setResumeFile] = useState<UploadedDocument | null>(null);
  const [coverLetterFile, setCoverLetterFile] =
    useState<UploadedDocument | null>(null);

  const user = mockUser;

  const pickResume = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        const selectedFile = result.assets[0];

        setResumeFile({
          fileName: selectedFile.name,
          uri: selectedFile.uri,
          mimeType: selectedFile.mimeType,
          size: selectedFile.size,
        });
      }
    } catch (error) {
      console.error("Error picking documents", error);
    }
  };

  const pickCoverLetter = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        const selectedFile = result.assets[0];

        setCoverLetterFile({
          fileName: selectedFile.name,
          uri: selectedFile.uri,
          mimeType: selectedFile.mimeType,
          size: selectedFile.size,
        });
      }
    } catch (error) {
      console.error("Error picking documents", error);
    }
  };

  const aboutMe = user.profile.aboutMe;

  const readLess =
    aboutMe.length > 250 ? aboutMe.slice(0, 250) + "..." : aboutMe;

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
                  source={user.basicInfo.avatar}
                />
                <View style={styles.profileEdit}>
                  <View style={styles.profileInfo}>
                    <Text style={styles.profileName}>
                      {user.basicInfo.fullName}
                    </Text>
                    <Text style={styles.profileCourse}>
                      {`${user.preferences.fieldOfStudy} Student`}
                    </Text>
                    <Text style={styles.profileText}>
                      {user.basicInfo.location}
                    </Text>
                    <Text style={styles.profileText}>
                      {`Availabe for internships ${user.preferences.availability}`}
                    </Text>
                  </View>
                  <EditIcon style={{ width: 50, height: 50 }} />
                </View>
              </View>

              {/* ABOUT ME CARD */}
              <GradientCard>
                <Text style={styles.cardTitle}>About me</Text>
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

              <GradientCard>
                <Text style={styles.cardTitle}>Resume</Text>
                <TouchableOpacity onPress={pickResume}>
                  <Text style={styles.cardText}>
                    {resumeFile ? resumeFile.fileName : "Upload Resume"}
                  </Text>
                </TouchableOpacity>
              </GradientCard>

              {/* COVER LETTER CARD */}
              <GradientCard>
                <Text style={styles.cardTitle}>Cover Letter</Text>
                <TouchableOpacity onPress={pickCoverLetter}>
                  <Text style={styles.cardText}>
                    {coverLetterFile
                      ? coverLetterFile.fileName
                      : "Upload Cover Letter"}
                  </Text>
                </TouchableOpacity>
              </GradientCard>

              {/* EDUCATION CARD */}
              <GradientCard>
                <Text style={styles.cardTitle}>Education</Text>
                {user.profile.education.map((education) => (
                  <View key={education.id} style={styles.textContainer}>
                    <Text style={styles.cardText}>{education.school}</Text>
                    <Text style={styles.cardText}>
                      {education.degree} • {education.graduation}
                    </Text>
                  </View>
                ))}
              </GradientCard>

              {/* PROJECTS CARD */}
              <GradientCard>
                <Text style={styles.cardTitle}>Projects</Text>
                {user.profile.projects.map((project, index) => {
                  const isExpanded = expandedProjectId === project.id;

                  const projectReadLess =
                    project.description.length > 100
                      ? project.description.slice(0, 100) + "..."
                      : project.description;

                  return (
                    <View key={project.id} style={styles.projectContainer}>
                      <Text style={styles.subTitle}>
                        {project.title} - {project.subtitle}
                      </Text>

                      <Text style={styles.description}>
                        {isExpanded ? project.description : projectReadLess}
                      </Text>
                      <TouchableOpacity
                        onPress={() =>
                          setExpandedProjectId(isExpanded ? null : project.id)
                        }
                      >
                        <Text style={styles.readDescriptionText}>
                          {isExpanded ? "Read less" : "Read more"}
                        </Text>
                      </TouchableOpacity>
                      {index !== user.profile.projects.length - 1 && (
                        <View style={styles.divider} />
                      )}
                    </View>
                  );
                })}
              </GradientCard>

              {/* SKILLS CARD */}
              <GradientCard>
                <Text style={styles.cardTitle}>Skills & Tools</Text>

                <View style={styles.chipContainer}>
                  {user.profile.skills.map((skill) => (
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
                        <Text style={styles.chipText}>{skill}</Text>
                      </BlurView>
                    </LinearGradient>
                  ))}
                </View>
              </GradientCard>

              {/* EXPERIENCE CARD */}
              <GradientCard>
                <Text style={styles.cardTitle}>Experience</Text>
                {user.profile.experience.map((experience, index) => (
                  <View key={experience.id} style={{ gap: 10 }}>
                    <Text
                      style={styles.subTitle}
                    >{`${experience.role} (${experience.type}) @ ${experience.company}`}</Text>
                    <Text style={styles.durationText}>
                      {experience.duration}
                    </Text>
                    {index !== user.profile.experience.length - 1 && (
                      <View style={styles.divider} />
                    )}
                  </View>
                ))}
              </GradientCard>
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
    fontWeight: "400",
    color: Colors.textMuted,
  },
  cardTitle: {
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
  cardText: {
    fontSize: 13,
    fontWeight: "400",
    color: Colors.textSecondary,
  },
  textContainer: {
    gap: 5,
  },
  projectContainer: {
    gap: 10,
  },
  subTitle: {
    color: Colors.textPrimary,
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    width: "100%",
  },
  actionBtn: {
    color: Colors.textTertiary,
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
  },
  chipGradientBorder: {
    borderRadius: 999,
    padding: 1,
    overflow: "hidden",
  },
  chipInner: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "rgba(34, 26, 61, 0.55)",
    overflow: "hidden",
  },
  chipText: {
    fontSize: 13,
    color: Colors.chipText,
  },
  durationText: {
    color: Colors.textMuted,
    fontWeight: "400",
  },
});

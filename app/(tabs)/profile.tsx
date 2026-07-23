import { useEffect, useMemo, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import * as DocumentPicker from "expo-document-picker";

import { Colors, Spacing } from "@/constants";
import EditIcon from "@/assets/pencil_edit_icon.svg";
import GradientCard from "../components/GradientCard";
import { useProfile } from "../context/ProfileContext";

type UploadedDocument = {
  fileName: string;
  uri: string | null;
  mimeType?: string;
  size?: number;
};

type Education = {
  id: string;
  school: string;
  degree: string;
  graduation: string;
};

type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
};

type Experience = {
  id: string;
  role: string;
  company: string;
  type: string;
  employmentType: string;
  duration: string;
};

type EditorKind = "about" | "education" | "projects" | "skills" | "experience";

// Skapar unika id:n för nya utbildningar, projekt och erfarenheter.
const createId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

// Återanvändbar liten kortknapp för Edit, Manage, Replace och Remove.
function ActionButton({
  label,
  onPress,
  danger = false,
}: {
  label: string;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <TouchableOpacity style={styles.actionButton} onPress={onPress}>
      <Text style={[styles.actionButtonText, danger && styles.dangerText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

// Placerar kortets titel och dess edit-knapp på samma rad.
function CardHeader({
  title,
  action,
}: {
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <View style={styles.cardHeader}>
      <Text style={styles.cardTitle}>{title}</Text>
      {action}
    </View>
  );
}

// Gemensamt formulärfält så att alla modaler får samma utseende och beteende.
function Field({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  multiline?: boolean;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.inputPlaceholder}
        multiline={multiline}
        style={[styles.modalInput, multiline && styles.multilineInput]}
      />
    </View>
  );
}

// Gemensam modal med tangentbordsanpassning, stängning och scrollbart innehåll.
function EditorModal({
  visible,
  title,
  onClose,
  children,
}: {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.modalOverlay}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.modalPanel}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <TouchableOpacity onPress={onClose} hitSlop={12}>
              <Text style={styles.closeButton}>×</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.modalContent}
          >
            {children}
          </ScrollView>
          <TouchableOpacity style={styles.doneButton} onPress={onClose}>
            <Text style={styles.doneButtonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export default function Profile() {
  const { userProfile, updateProfile } = useProfile();
  const user = userProfile;

  // Styr det globala edit-läget och vilken kortmodal som för tillfället är öppen.
  const [isEditMode, setIsEditMode] = useState(false);
  const [activeEditor, setActiveEditor] = useState<EditorKind | null>(null);
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    null,
  );

  // Lokala utkast gör att ändringar inte sparas förrän användaren trycker Save.
  const [aboutMe, setAboutMe] = useState(user.profile.aboutMe);
  const [education, setEducation] = useState<Education[]>(
    user.profile.education,
  );
  const [projects, setProjects] = useState<Project[]>(user.profile.projects);
  const [skills, setSkills] = useState<string[]>(user.profile.skills);
  const [experience, setExperience] = useState<Experience[]>(
    user.profile.experience,
  );
  const [resumeFile, setResumeFile] = useState<UploadedDocument>(
    user.profile.documents.resume,
  );
  const [coverLetterFile, setCoverLetterFile] = useState<UploadedDocument>(
    user.profile.documents.coverLetter,
  );

  // Synkroniserar utkasten med den senast sparade profilen utanför edit-läget.
  useEffect(() => {
    if (!isEditMode) {
      setAboutMe(user.profile.aboutMe);
      setEducation(user.profile.education);
      setProjects(user.profile.projects);
      setSkills(user.profile.skills);
      setExperience(user.profile.experience);
      setResumeFile(user.profile.documents.resume);
      setCoverLetterFile(user.profile.documents.coverLetter);
    }
  }, [isEditMode, user.profile]);

  // Cancel återställer samtliga kort och dokument till senast sparade värden.
  const resetDraft = () => {
    setAboutMe(user.profile.aboutMe);
    setEducation(user.profile.education);
    setProjects(user.profile.projects);
    setSkills(user.profile.skills);
    setExperience(user.profile.experience);
    setResumeFile(user.profile.documents.resume);
    setCoverLetterFile(user.profile.documents.coverLetter);
    setActiveEditor(null);
    setIsEditMode(false);
  };

  // Save skriver alla utkast till ProfileContext i en gemensam uppdatering.
  const saveProfile = () => {
    updateProfile({
      profile: {
        ...user.profile,
        aboutMe,
        education,
        projects,
        skills: skills.map((skill) => skill.trim()).filter(Boolean),
        experience,
        documents: { resume: resumeFile, coverLetter: coverLetterFile },
      },
    });
    setActiveEditor(null);
    setIsEditMode(false);
  };

  // Öppnar filväljaren för PDF och ersätter rätt dokument i det lokala utkastet.
  const pickDocument = async (kind: "resume" | "coverLetter") => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        const file = result.assets[0];
        const document = {
          fileName: file.name,
          uri: file.uri,
          mimeType: file.mimeType,
          size: file.size,
        };
        if (kind === "resume") setResumeFile(document);
        else setCoverLetterFile(document);
      }
    } catch (error) {
      console.error("Error picking document", error);
    }
  };

  // Förkortar About me-texten tills användaren väljer Read more.
  const visibleAbout = useMemo(
    () =>
      !isAboutExpanded && aboutMe.length > 250
        ? `${aboutMe.slice(0, 250)}...`
        : aboutMe,
    [aboutMe, isAboutExpanded],
  );

  return (
    <GestureHandlerRootView style={styles.flex}>
      <LinearGradient
        colors={Colors.appBackgroundGradient}
        locations={[0, 0.58, 1]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.95, y: 1 }}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.screenContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.profileContainer}>
            <Image style={styles.avatar} source={user.basicInfo.avatar} />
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
                  {`Available for internships ${user.preferences.availability}`}
                </Text>
              </View>
              {/* Pennan aktiverar edit-läget och visar åtgärdsknapparna på korten. */}
              {!isEditMode && (
                <TouchableOpacity
                  onPress={() => setIsEditMode(true)}
                  hitSlop={12}
                >
                  <EditIcon width={20} height={20} />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {isEditMode && (
            <LinearGradient
              colors={["rgba(255,255,255,0.12)", "rgba(124,58,237,0.20)"]}
              style={styles.editingProfileChip}
            >
              <BlurView
                intensity={20}
                tint="dark"
                style={styles.editingProfileInnerChip}
              >
                <Text style={styles.chipText}>Editing Profile</Text>
              </BlurView>
            </LinearGradient>
          )}

          {/* About me får en Edit-knapp som öppnar textmodulen nedanför. */}
          <GradientCard>
            <CardHeader
              title="About me"
              action={
                isEditMode ? (
                  <ActionButton
                    label="Edit"
                    onPress={() => setActiveEditor("about")}
                  />
                ) : undefined
              }
            />
            <Text style={styles.description}>{visibleAbout}</Text>
            {aboutMe.length > 250 && (
              <TouchableOpacity
                onPress={() => setIsAboutExpanded((value) => !value)}
              >
                <Text style={styles.readDescriptionText}>
                  {isAboutExpanded ? "Read less" : "Read more"}
                </Text>
              </TouchableOpacity>
            )}
          </GradientCard>

          {/* Resume kan ersättas med en PDF eller tas bort medan profilen redigeras. */}
          <GradientCard>
            <CardHeader
              title="Resume"
              action={
                isEditMode ? (
                  <View style={styles.groupedActions}>
                    <ActionButton
                      label="Replace"
                      onPress={() => pickDocument("resume")}
                    />
                    <ActionButton
                      label="Remove"
                      danger
                      onPress={() => setResumeFile({ fileName: "", uri: null })}
                    />
                  </View>
                ) : undefined
              }
            />
            <Text style={styles.cardText}>
              {resumeFile.fileName || "No resume uploaded"}
            </Text>
          </GradientCard>

          {/* Cover Letter använder samma Replace/Remove-flöde som Resume. */}
          <GradientCard>
            <CardHeader
              title="Cover Letter"
              action={
                isEditMode ? (
                  <View style={styles.groupedActions}>
                    <ActionButton
                      label="Replace"
                      onPress={() => pickDocument("coverLetter")}
                    />
                    <ActionButton
                      label="Remove"
                      danger
                      onPress={() =>
                        setCoverLetterFile({ fileName: "", uri: null })
                      }
                    />
                  </View>
                ) : undefined
              }
            />
            <Text style={styles.cardText}>
              {coverLetterFile.fileName || "No cover letter uploaded"}
            </Text>
          </GradientCard>

          {/* Education öppnar formuläret för skola, examen och examensdatum. */}
          <GradientCard>
            <CardHeader
              title="Education"
              action={
                isEditMode ? (
                  <ActionButton
                    label="Edit"
                    onPress={() => setActiveEditor("education")}
                  />
                ) : undefined
              }
            />
            {education.map((item) => (
              <View key={item.id} style={styles.textContainer}>
                <Text style={styles.subTitle}>{item.school}</Text>
                <Text style={styles.cardText}>{item.degree}</Text>
                <Text style={styles.cardText}>{item.graduation}</Text>
              </View>
            ))}
          </GradientCard>

          {/* Projects öppnar Manage där projekt kan läggas till, ändras och tas bort. */}
          <GradientCard>
            <CardHeader
              title="Projects"
              action={
                isEditMode ? (
                  <ActionButton
                    label="Manage"
                    onPress={() => setActiveEditor("projects")}
                  />
                ) : undefined
              }
            />
            {projects.map((project, index) => {
              const expanded = expandedProjectId === project.id;
              const shortened =
                project.description.length > 100
                  ? `${project.description.slice(0, 100)}...`
                  : project.description;
              return (
                <View key={project.id} style={styles.itemContainer}>
                  <Text style={styles.subTitle}>
                    {project.title} - {project.subtitle}
                  </Text>
                  <Text style={styles.description}>
                    {expanded ? project.description : shortened}
                  </Text>
                  {project.description.length > 100 && (
                    <TouchableOpacity
                      onPress={() =>
                        setExpandedProjectId(expanded ? null : project.id)
                      }
                    >
                      <Text style={styles.readDescriptionText}>
                        {expanded ? "Read less" : "Read more"}
                      </Text>
                    </TouchableOpacity>
                  )}
                  {index < projects.length - 1 && (
                    <View style={styles.divider} />
                  )}
                </View>
              );
            })}
          </GradientCard>

          {/* Skills & Tools öppnar en enkel lista för add, update och remove. */}
          <GradientCard>
            <CardHeader
              title="Skills & Tools"
              action={
                isEditMode ? (
                  <ActionButton
                    label="Manage"
                    onPress={() => setActiveEditor("skills")}
                  />
                ) : undefined
              }
            />
            <View style={styles.chipContainer}>
              {skills.filter(Boolean).map((skill, index) => (
                <LinearGradient
                  key={`${skill}-${index}`}
                  colors={["rgba(255,255,255,0.12)", "rgba(124,58,237,0.20)"]}
                  style={styles.chipGradientBorder}
                >
                  <BlurView intensity={20} tint="dark" style={styles.chipInner}>
                    <Text style={styles.chipText}>{skill}</Text>
                  </BlurView>
                </LinearGradient>
              ))}
            </View>
          </GradientCard>

          {/* Experience hanterar roller, företag, anställningstyp och tidslängd. */}
          <GradientCard>
            <CardHeader
              title="Experience"
              action={
                isEditMode ? (
                  <ActionButton
                    label="Manage"
                    onPress={() => setActiveEditor("experience")}
                  />
                ) : undefined
              }
            />
            {experience.map((item, index) => (
              <View key={item.id} style={styles.itemContainer}>
                <Text style={styles.subTitle}>
                  {item.role} @ {item.company}
                </Text>
                <Text style={styles.cardText}>
                  {[item.type, item.employmentType].filter(Boolean).join(" • ")}
                </Text>
                <Text style={styles.durationText}>{item.duration}</Text>
                {index < experience.length - 1 && (
                  <View style={styles.divider} />
                )}
              </View>
            ))}
          </GradientCard>

          {/* De globala knapparna sparar hela utkastet eller återställer alla ändringar. */}
          {isEditMode && (
            <View style={styles.footerActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={resetDraft}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={saveProfile}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>

        {/* Modal för att uppdatera presentationstexten. */}
        <EditorModal
          visible={activeEditor === "about"}
          title="Edit About me"
          onClose={() => setActiveEditor(null)}
        >
          <Field
            label="About me"
            value={aboutMe}
            onChangeText={setAboutMe}
            placeholder="Describe yourself..."
            multiline
          />
        </EditorModal>

        {/* Modal för att uppdatera, lägga till eller ta bort utbildningar. */}
        <EditorModal
          visible={activeEditor === "education"}
          title="Edit Education"
          onClose={() => setActiveEditor(null)}
        >
          {education.map((item) => (
            <View key={item.id} style={styles.editorItem}>
              <Field
                label="School / university"
                value={item.school}
                onChangeText={(school) =>
                  setEducation((items) =>
                    items.map((entry) =>
                      entry.id === item.id ? { ...entry, school } : entry,
                    ),
                  )
                }
                placeholder="University West"
              />
              <Field
                label="Degree"
                value={item.degree}
                onChangeText={(degree) =>
                  setEducation((items) =>
                    items.map((entry) =>
                      entry.id === item.id ? { ...entry, degree } : entry,
                    ),
                  )
                }
                placeholder="BSc in Informatics"
              />
              <Field
                label="Expected graduation"
                value={item.graduation}
                onChangeText={(graduation) =>
                  setEducation((items) =>
                    items.map((entry) =>
                      entry.id === item.id ? { ...entry, graduation } : entry,
                    ),
                  )
                }
                placeholder="Expected graduation 2027"
              />
              <TouchableOpacity
                onPress={() =>
                  setEducation((items) =>
                    items.filter((entry) => entry.id !== item.id),
                  )
                }
              >
                <Text style={styles.removeText}>Remove education</Text>
              </TouchableOpacity>
            </View>
          ))}
          <TouchableOpacity
            style={styles.addButton}
            onPress={() =>
              setEducation((items) => [
                ...items,
                { id: createId("edu"), school: "", degree: "", graduation: "" },
              ])
            }
          >
            <Text style={styles.addButtonText}>+ Add education</Text>
          </TouchableOpacity>
        </EditorModal>

        {/* Modal för att uppdatera, lägga till eller ta bort projekt. */}
        <EditorModal
          visible={activeEditor === "projects"}
          title="Manage Projects"
          onClose={() => setActiveEditor(null)}
        >
          {projects.map((project) => (
            <View key={project.id} style={styles.editorItem}>
              <Field
                label="Project name"
                value={project.title}
                onChangeText={(title) =>
                  setProjects((items) =>
                    items.map((entry) =>
                      entry.id === project.id ? { ...entry, title } : entry,
                    ),
                  )
                }
                placeholder="Project name"
              />
              <Field
                label="Role / subtitle"
                value={project.subtitle}
                onChangeText={(subtitle) =>
                  setProjects((items) =>
                    items.map((entry) =>
                      entry.id === project.id ? { ...entry, subtitle } : entry,
                    ),
                  )
                }
                placeholder="Your role in the project"
              />
              <Field
                label="Description"
                value={project.description}
                onChangeText={(description) =>
                  setProjects((items) =>
                    items.map((entry) =>
                      entry.id === project.id
                        ? { ...entry, description }
                        : entry,
                    ),
                  )
                }
                placeholder="Describe the project"
                multiline
              />
              <TouchableOpacity
                onPress={() =>
                  setProjects((items) =>
                    items.filter((entry) => entry.id !== project.id),
                  )
                }
              >
                <Text style={styles.removeText}>Remove project</Text>
              </TouchableOpacity>
            </View>
          ))}
          <TouchableOpacity
            style={styles.addButton}
            onPress={() =>
              setProjects((items) => [
                ...items,
                {
                  id: createId("project"),
                  title: "",
                  subtitle: "",
                  description: "",
                },
              ])
            }
          >
            <Text style={styles.addButtonText}>+ Add project</Text>
          </TouchableOpacity>
        </EditorModal>

        {/* Modal för att uppdatera, lägga till eller ta bort skills och tools. */}
        <EditorModal
          visible={activeEditor === "skills"}
          title="Manage Skills & Tools"
          onClose={() => setActiveEditor(null)}
        >
          {skills.map((skill, index) => (
            <View key={index} style={styles.inlineEditorRow}>
              <TextInput
                value={skill}
                onChangeText={(value) =>
                  setSkills((items) =>
                    items.map((item, itemIndex) =>
                      itemIndex === index ? value : item,
                    ),
                  )
                }
                placeholder="Skill or tool"
                placeholderTextColor={Colors.inputPlaceholder}
                style={[styles.modalInput, styles.flex]}
              />
              <TouchableOpacity
                onPress={() =>
                  setSkills((items) =>
                    items.filter((_, itemIndex) => itemIndex !== index),
                  )
                }
              >
                <Text style={styles.rowRemoveButton}>×</Text>
              </TouchableOpacity>
            </View>
          ))}
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setSkills((items) => [...items, ""])}
          >
            <Text style={styles.addButtonText}>+ Add skill or tool</Text>
          </TouchableOpacity>
        </EditorModal>

        {/* Modal för att uppdatera, lägga till eller ta bort erfarenheter. */}
        <EditorModal
          visible={activeEditor === "experience"}
          title="Manage Experience"
          onClose={() => setActiveEditor(null)}
        >
          {experience.map((item) => (
            <View key={item.id} style={styles.editorItem}>
              <Field
                label="Role"
                value={item.role}
                onChangeText={(role) =>
                  setExperience((items) =>
                    items.map((entry) =>
                      entry.id === item.id ? { ...entry, role } : entry,
                    ),
                  )
                }
                placeholder="Frontend Developer"
              />
              <Field
                label="Company"
                value={item.company}
                onChangeText={(company) =>
                  setExperience((items) =>
                    items.map((entry) =>
                      entry.id === item.id ? { ...entry, company } : entry,
                    ),
                  )
                }
                placeholder="Company"
              />
              <Field
                label="Type"
                value={item.type}
                onChangeText={(type) =>
                  setExperience((items) =>
                    items.map((entry) =>
                      entry.id === item.id ? { ...entry, type } : entry,
                    ),
                  )
                }
                placeholder="Internship"
              />
              <Field
                label="Employment type"
                value={item.employmentType}
                onChangeText={(employmentType) =>
                  setExperience((items) =>
                    items.map((entry) =>
                      entry.id === item.id
                        ? { ...entry, employmentType }
                        : entry,
                    ),
                  )
                }
                placeholder="Full-time"
              />
              <Field
                label="Duration"
                value={item.duration}
                onChangeText={(duration) =>
                  setExperience((items) =>
                    items.map((entry) =>
                      entry.id === item.id ? { ...entry, duration } : entry,
                    ),
                  )
                }
                placeholder="1 year"
              />
              <TouchableOpacity
                onPress={() =>
                  setExperience((items) =>
                    items.filter((entry) => entry.id !== item.id),
                  )
                }
              >
                <Text style={styles.removeText}>Remove experience</Text>
              </TouchableOpacity>
            </View>
          ))}
          <TouchableOpacity
            style={styles.addButton}
            onPress={() =>
              setExperience((items) => [
                ...items,
                {
                  id: createId("exp"),
                  role: "",
                  company: "",
                  type: "",
                  employmentType: "",
                  duration: "",
                },
              ])
            }
          >
            <Text style={styles.addButtonText}>+ Add experience</Text>
          </TouchableOpacity>
        </EditorModal>
      </LinearGradient>
    </GestureHandlerRootView>
  );
}

// Stilar för edit-knappar, formulärmodaler och Save/Cancel-flödet enligt designen.
const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1 },
  screenContent: {
    gap: 11,
    paddingTop: 54,
    paddingHorizontal: Spacing.screenPadding,
    paddingBottom: 125,
  },
  profileContainer: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: 7,
  },
  avatar: { width: 80, height: 80 },
  profileEdit: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  profileInfo: { gap: 5 },
  profileName: { fontSize: 15, fontWeight: "600", color: Colors.textPrimary },
  profileCourse: {
    fontSize: 13,
    fontWeight: "500",
    color: Colors.textSecondary,
  },
  profileText: { fontSize: 12, color: Colors.textMuted },
  editingProfileChip: {
    alignSelf: "center",
    borderRadius: 999,
    padding: 1,
    overflow: "hidden",
    marginBottom: 8,
  },
  editingProfileInnerChip: {
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
    backgroundColor: "rgba(34,26,61,0.55)",
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 25,
  },
  cardTitle: { fontSize: 15, color: Colors.textPrimary, fontWeight: "600" },
  groupedActions: { flexDirection: "row", borderRadius: 5, overflow: "hidden" },
  actionButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "rgba(167,139,250,0.35)",
    borderRadius: 5,
  },
  actionButtonText: { color: Colors.textTertiary, fontSize: 10 },
  dangerText: { color: Colors.textTertiary },
  description: { fontSize: 13, lineHeight: 16, color: Colors.textSecondary },
  readDescriptionText: {
    color: Colors.textMuted,
    fontSize: 13,
    textDecorationLine: "underline",
    alignSelf: "flex-start",
  },
  cardText: { fontSize: 13, color: Colors.textSecondary },
  textContainer: { gap: 6 },
  itemContainer: { gap: 9 },
  subTitle: { color: Colors.textPrimary, fontSize: 13, fontWeight: "500" },
  durationText: { color: Colors.textMuted, fontSize: 13 },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    width: "100%",
    marginTop: 2,
  },
  chipContainer: { flexDirection: "row", flexWrap: "wrap", gap: 5 },
  chipGradientBorder: { borderRadius: 999, padding: 1, overflow: "hidden" },
  chipInner: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "rgba(34,26,61,0.55)",
    overflow: "hidden",
  },
  chipText: { fontSize: 13, color: Colors.chipText },
  footerActions: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 26,
    paddingVertical: 10,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: Colors.primaryLight,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  cancelButtonText: { color: Colors.textMuted, fontSize: 13 },
  saveButton: {
    backgroundColor: Colors.primary,
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 10,
    shadowColor: Colors.shadow,
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  saveButtonText: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: Colors.overlay,
  },
  modalPanel: {
    maxHeight: "82%",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(167,139,250,0.5)",
    backgroundColor: "#211638",
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 12,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  modalTitle: { color: Colors.textPrimary, fontSize: 18, fontWeight: "600" },
  closeButton: { color: Colors.textTertiary, fontSize: 28, lineHeight: 28 },
  modalContent: { gap: 14, paddingBottom: 8 },
  field: { gap: 6 },
  fieldLabel: { color: Colors.textSecondary, fontSize: 12, fontWeight: "500" },
  modalInput: {
    borderWidth: 1,
    borderColor: "rgba(167,139,250,0.45)",
    borderRadius: 9,
    color: Colors.inputText,
    paddingHorizontal: 11,
    paddingVertical: 10,
    fontSize: 13,
    backgroundColor: "rgba(255,255,255,0.025)",
  },
  multilineInput: { minHeight: 94, textAlignVertical: "top" },
  editorItem: {
    gap: 11,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
    paddingBottom: 16,
  },
  removeText: { color: "#F0A6B2", fontSize: 12, alignSelf: "flex-end" },
  addButton: {
    borderWidth: 1,
    borderColor: Colors.primaryLight,
    borderRadius: 9,
    paddingVertical: 10,
    alignItems: "center",
  },
  addButtonText: { color: Colors.accentSoft, fontSize: 13, fontWeight: "500" },
  doneButton: {
    marginTop: 14,
    alignSelf: "flex-end",
    borderRadius: 999,
    backgroundColor: Colors.primary,
    paddingHorizontal: 21,
    paddingVertical: 10,
  },
  doneButtonText: {
    color: Colors.textPrimary,
    fontWeight: "600",
    fontSize: 13,
  },
  inlineEditorRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  rowRemoveButton: { color: "#F0A6B2", fontSize: 25, paddingHorizontal: 4 },
});

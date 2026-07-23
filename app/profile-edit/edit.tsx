import { useState } from "react";
import { useRouter } from "expo-router";
import { useProfile } from "../context/ProfileContext";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  ScrollView,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing } from "@/constants";

export default function EditProfile() {
  const router = useRouter();
  const { userProfile, updateProfile } = useProfile(); // ← Hämta från Context

  // State för About Me formulär
  const [aboutMe, setAboutMe] = useState(userProfile.profile.aboutMe);

  const handleSaveAboutMe = () => {
    // Uppdatera Context med ny about me
    updateProfile({
      profile: {
        ...userProfile.profile,
        aboutMe: aboutMe, // Den nya texten
      },
    });
    router.back();
  };

  return (
    <LinearGradient
      colors={Colors.appBackgroundGradient}
      locations={[0, 0.58, 1]}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.95, y: 1 }}
      style={styles.container}
    >
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Edit Profile</Text>

        {/* ABOUT ME FORMULÄR */}
        <View style={styles.section}>
          <Text style={styles.label}>About Me</Text>
          <TextInput
            value={aboutMe}
            onChangeText={setAboutMe}
            multiline
            numberOfLines={5}
            placeholder="Beskriv dig själv..."
            style={styles.input}
            placeholderTextColor={Colors.inputPlaceholder}
          />
        </View>

        {/* SPARA KNAPP */}
        <TouchableOpacity onPress={handleSaveAboutMe} style={styles.saveButton}>
          <Text style={styles.saveText}>Spara About Me</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: Spacing.screenPadding, paddingTop: 60 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.textPrimary,
    marginBottom: 20,
  },
  section: { marginBottom: 20 },
  label: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: 12,
    padding: 12,
    color: Colors.inputText,
    fontSize: 16,
    minHeight: 100,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  saveText: { color: Colors.textPrimary, fontSize: 16, fontWeight: "600" },
});

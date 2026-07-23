import { Stack } from "expo-router";
import ProfileProvider from "./context/ProfileContext"; // ← Lägg till

export default function RootLayout() {
  return (
    <ProfileProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="job" />
        <Stack.Screen name="profile-edit" />
      </Stack>
    </ProfileProvider>
  );
}

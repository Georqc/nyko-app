import NavBar from "../components/NavBar";
import JobProvider from "../context/JobContext";

import { Stack } from "expo-router";
import { View } from "react-native";

export default function TabsLayout() {
  return (
    <JobProvider>
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="explore" />
          <Stack.Screen name="applications" />
          <Stack.Screen name="profile" />
        </Stack>
        <NavBar />
      </View>
    </JobProvider>
  );
}

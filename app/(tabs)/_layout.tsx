import NavBar from "../components/NavBar";
import JobProvider from "../context/JobContext";
import { Stack } from "expo-router";
import { View } from "react-native";

export default function Layout() {
  return (
    <JobProvider>
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }} />
        <NavBar />
      </View>
    </JobProvider>
  );
}

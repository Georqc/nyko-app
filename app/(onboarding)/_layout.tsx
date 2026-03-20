import { Stack } from "expo-router";

export const unstable_settings = {
  initialRouteName: "step1",
};

export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
        fullScreenGestureEnabled: true,
      }}
    />
  );
}

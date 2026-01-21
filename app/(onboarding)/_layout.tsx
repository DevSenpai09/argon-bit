import { Stack } from "expo-router";

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="onboarding-screen-1" />
      <Stack.Screen name="onboarding-screen-2" />
      <Stack.Screen name="onboarding-screen-3" />
      <Stack.Screen name="onboarding-screen-4" />
    </Stack>
  );
}

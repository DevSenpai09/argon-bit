import { Redirect } from "expo-router";

export default function Index() {
  // Directly redirecting to the first onboarding screen.
  // In a real app, you would check if they've already seen it.
  return <Redirect href="../onboarding-screen-1" />;
}

import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";
import { FontAwesome } from "@expo/vector-icons";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { View } from "react-native";
import CustomSplashScreen from "../components/CustomSplashScreen";
import "../global.css";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);
  const [splashAnimationFinished, setSplashAnimationFinished] = useState(false);

  const [loaded, error] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    ...FontAwesome.font,
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    async function prepare() {
      try {
        if (loaded) {
          // Hide the native splash screen as soon as fonts are loaded
          // The CustomSplashScreen is already covering it
          await SplashScreen.hideAsync();

          // Wait for our artificial delay
          await new Promise((resolve) => setTimeout(resolve, 2000));

          // Signal that our app logic is ready
          setAppIsReady(true);
        }
      } catch (e) {
        console.warn(e);
      }
    }
    prepare();
  }, [loaded]);

  // If fonts aren't loaded yet, keep the native splash visible
  if (!loaded) {
    return null;
  }

  return (
    <View style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(onboarding)" />
      </Stack>

      {/* We render our custom splash screen on top of the stack */}
      {!splashAnimationFinished && (
        <CustomSplashScreen
          isReady={appIsReady}
          onAnimationComplete={() => setSplashAnimationFinished(true)}
        />
      )}
    </View>
  );
}

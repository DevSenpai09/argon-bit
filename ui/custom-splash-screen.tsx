import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

interface CustomSplashScreenProps {
  isReady: boolean;
  onAnimationComplete: () => void;
}

export default function CustomSplashScreen({
  isReady,
  onAnimationComplete,
}: CustomSplashScreenProps) {
  const colorScheme = useColorScheme();
  const fadeAnim = useRef(new Animated.Value(1)).current; // For the entire screen fade-out
  const pulseAnim = useRef(new Animated.Value(1)).current; // For the logo pulse
  const [isVisible, setIsVisible] = useState(true);

  // Determine colors based on the user's theme (matching app.json)
  const isDark = colorScheme === "dark";
  const backgroundColor = isDark ? "#000000" : "#ffffff";

  // Pulse animation loop
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1, // Scale up to 110%
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1, // Scale back to 100%
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    );

    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  useEffect(() => {
    if (isReady) {
      // Start the fade-out animation when the app is ready
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 800, // 800ms for a smooth fade
        useNativeDriver: true, // Crucial for performance
      }).start(() => {
        setIsVisible(false);
        onAnimationComplete();
      });
    }
  }, [isReady, fadeAnim, onAnimationComplete]);

  if (!isVisible) return null;

  return (
    <Animated.View
      style={[styles.container, { backgroundColor, opacity: fadeAnim }]}
    >
      {/* Background Image - Fill the entire screen */}
      <Image
        source={require("../assets/images/splash-bg.png")}
        style={styles.backgroundImage}
        resizeMode="cover" // Cover ensures the image fills the screen
      />

      {/* Logo Container - Absolute centered on top of background */}
      <View style={styles.logoContainer}>
        <Animated.Image
          source={require("../assets/images/logo.png")}
          style={[
            styles.logo,
            {
              transform: [{ scale: pulseAnim }],
            },
          ]}
          resizeMode="contain"
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  logoContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 180,
    height: 180,
  },
});

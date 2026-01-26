import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  FlatList,
  Image,
  ImageSourcePropType,
  Text,
  useWindowDimensions,
  View,
  ViewToken,
} from "react-native";
import Button from "../../ui/button";

// 1. Define your data structure
interface OnboardingItem {
  id: string;
  image: ImageSourcePropType;
  title: string;
  description: string;
}

// 2. Combine all your screen data into one array
const slides: OnboardingItem[] = [
  {
    id: "1",
    image: require("@/assets/images/onboarding-1.png"),
    title: "Send and receive cryptocurrency instantly",
    description:
      "Send and receive cryptocurrencies instantly. Also track the crypto, swap progress on the exchange page.",
  },
  {
    id: "2",
    image: require("@/assets/images/onboarding-2.png"),
    title: "Real-time copy trading",
    description:
      "Copy trading lets you replicate another trader's positions in real time. Choose your investment amount, and your account will automatically mirror their trades.",
  },
  {
    id: "3",
    image: require("@/assets/images/onboarding-3.png"),
    title: "Seemless Deposit and withdrawals",
    description:
      "Experience our instant withdrawal feature, enabling immediate transfers to your bank account.",
  },
  {
    id: "4",
    image: require("@/assets/images/onboarding-4.png"),
    title: "Effortless Crypto Mining",
    description:
      "Harness the power of advanced mining technology to earn cryptocurrencies seamlessly and efficiently. Let your assets work for you.",
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions(); // Get screen width for full-width slides
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 3. Update the current index when the user swipes
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index);
      }
    },
  ).current;

  // Configuration for swipe sensitivity
  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  // 4. Handle "Next" Button Press
  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      // Logic for the final step is handled in the UI rendering below
    }
  };

  // 5. Render a single slide
  const renderItem = ({ item }: { item: OnboardingItem }) => {
    return (
      <View
        style={{ width }} // Ensure the slide takes full screen width
        className="flex-1 gap-10 justify-end px-6 pb-12"
      >
        <Image
          source={item.image}
          className="w-full h-[30%] rounded-lg"
          resizeMode="cover"
        />

        <View className="flex gap-2">
          <Text className="text-[30px] font-poppins-semibold text-center">
            {item.title}
          </Text>
          <Text className="text-center text-[24px] font-poppins text-black opacity-30">
            {item.description}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-white">
      {/* The Swipeable Area */}
      <FlatList
        data={slides}
        renderItem={renderItem}
        horizontal
        pagingEnabled // This enables the "snap to page" physics
        showsHorizontalScrollIndicator={false}
        bounces={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfig}
        ref={flatListRef}
        scrollEventThrottle={32}
      />

      {/* Footer Area (Dots + Buttons) */}
      <View className="px-6 pb-12 gap-10">
        {/* Pagination Dots */}
        <View className="flex flex-row justify-center items-center gap-2">
          {[...Array(slides.length)].map((_, index) => (
            <View
              key={index}
              className={`w-6 h-2 rounded-full ${
                index <= currentIndex ? "bg-[#1FA747]" : "bg-[#E8E8E8]"
              }`}
            ></View>
          ))}
        </View>

        {/* Dynamic Buttons */}
        {currentIndex === slides.length - 1 ? (
          // Last Slide: Show "Login" and "Get Started"
          <View className="flex flex-row gap-4">
            <Button
              title="Login"
              variant="outline"
              className="flex-1"
              onPress={() => router.replace("/login")}
            />
            <Button
              title="Get Started"
              className="flex-1"
              onPress={() => router.replace("/sign-up")}
            />
          </View>
        ) : (
          // Slides 1-3: Show "Next"
          <Button title="Next" onPress={handleNext} />
        )}
      </View>
    </View>
  );
}

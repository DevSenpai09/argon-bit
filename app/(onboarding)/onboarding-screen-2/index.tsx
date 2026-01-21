import { useRouter } from "expo-router";
import { Image, Text, View } from "react-native";
import PaginationDots from "../../../components/onboarding/PaginationDots";
import Button from "../../../components/ui/Button";

export default function OnboardingScreen2() {
  const router = useRouter();

  return (
    <View className="flex-1 gap-10 justify-end bg-white px-6 pb-12">
      <Image
        source={require("../../../assets/images/onboarding-2.png")}
        className="w-full h-[30%] rounded-lg"
        resizeMode="cover"
      />

      <View className="flex gap-2">
        <Text className="text-[30px] font-poppins-semibold text-center">
          Real-time copy trading
        </Text>
        <Text className="text-center text-[24px] font-poppins text-black opacity-30">
          Copy trading lets you replicate another trader's positions in real
          time. Choose your investment amount, and your account will
          automatically mirror their trades.
        </Text>
      </View>

      <PaginationDots total={4} current={1} />

      <Button
        title="Next"
        onPress={() => router.push("../onboarding-screen-3")}
      />
    </View>
  );
}

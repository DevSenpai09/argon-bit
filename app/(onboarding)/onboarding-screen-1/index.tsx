import { useRouter } from "expo-router";
import { Image, Text, View } from "react-native";
import PaginationDots from "../../../components/onboarding/PaginationDots";
import Button from "../../../components/ui/Button";

export default function OnboardingScreen1() {
  const router = useRouter();

  return (
    <View className="flex-1 gap-10 justify-end bg-white px-6 pb-12">
      <Image
        source={require("../../../assets/images/onboarding-1.png")}
        className="w-full h-[30%] rounded-lg"
        resizeMode="cover"
      />

      <View className="flex gap-2">
        <Text className="text-[30px] font-poppins-semibold text-center">
          Send and receive cryptocurrency instantly
        </Text>
        <Text className="text-center text-[24px] font-poppins text-black opacity-30">
          Send and receive cryptocurrencies instantly. Also track the crypto,
          swap progress on the exchange page.
        </Text>
      </View>

      <PaginationDots total={4} current={0} />

      <Button
        title="Next"
        onPress={() => router.push("../onboarding-screen-2")}
      />
    </View>
  );
}

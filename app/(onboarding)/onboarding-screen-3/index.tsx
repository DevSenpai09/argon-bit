import { useRouter } from "expo-router";
import { Image, Text, View } from "react-native";
import PaginationDots from "../../../components/onboarding/PaginationDots";
import Button from "../../../components/ui/Button";

export default function OnboardingScreen3() {
  const router = useRouter();

  return (
    <View className="flex-1 gap-10 justify-end bg-white px-6 pb-12">
      <Image
        source={require("../../../assets/images/onboarding-3.png")}
        className="w-full h-[30%] rounded-lg"
        resizeMode="cover"
      />

      <View className="flex gap-2">
        <Text className="text-[30px] font-poppins-semibold text-center">
          Seemless Deposit and withdrawals
        </Text>
        <Text className="text-center text-[24px] font-poppins text-black opacity-30">
          Experience our instant withdrawal feature, enabling immediate
          transfers to your bank account.
        </Text>
      </View>

      <PaginationDots total={4} current={2} />

      <Button
        title="Next"
        onPress={() => router.push("../onboarding-screen-4")}
      />
    </View>
  );
}

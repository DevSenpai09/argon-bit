import { useRouter } from "expo-router";
import { Image, Text, View } from "react-native";
import PaginationDots from "../../../components/onboarding/PaginationDots";
import Button from "../../../components/ui/Button";

export default function OnboardingScreen4() {
  const router = useRouter();

  return (
    <View className="flex-1 gap-10 justify-end bg-white px-6 pb-12">
      <Image
        source={require("../../../assets/images/onboarding-4.png")}
        className="w-full h-[30%] rounded-lg"
        resizeMode="cover"
      />

      <View className="flex gap-2">
        <Text className="text-[30px] font-poppins-semibold text-center">
          Effortless Crypto Mining
        </Text>
        <Text className="text-center text-[24px] font-poppins text-black opacity-30">
          Harness the power of advanced mining technology to earn
          cryptocurrencies seamlessly and efficiently. Let your assets work for
          you.
        </Text>
      </View>

      <PaginationDots total={4} current={3} />

      <View className="flex flex-row gap-4">
        <Button
          title="Login"
          variant="outline"
          className="flex-1"
          onPress={() => router.replace("../login")} // Placeholder
        />
        <Button
          title="Get Started"
          className="flex-1"
          onPress={() => router.replace("../onboarding-screen-1")} // Placeholder
        />
      </View>
    </View>
  );
}

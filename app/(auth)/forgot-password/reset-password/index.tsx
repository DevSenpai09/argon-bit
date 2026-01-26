import Button from "@/ui/button";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

export default function ResetPasswordScreen() {
  const router = useRouter();

  const handleSendLink = () => {
    router.push("../forgot-password/confirm-email");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "padding"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
      className="flex-1"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View className="flex-1 bg-white">
          <View className="w-full h-80 bg-[#1FA747]">
            <Image
              source={require("@/assets/images/auth-screen-line.png")}
              className="w-full h-full absolute"
              resizeMode="contain"
            />
            <View className="p-6 flex-1 justify-between">
              <Image
                source={require("@/assets/images/logo.png")}
                className="w-32"
                resizeMode="contain"
              />

              <View className="flex gap-1">
                <Text className="text-[24px] text-white font-poppins-semibold">
                  Enter new password
                </Text>
                <Text className="text-[14px] text-white max-w-[320px] opacity-70 font-poppins">
                  Please put in a new password for your account.
                </Text>
              </View>
            </View>
          </View>

          <View className="p-5 flex-1 flex gap-10">
            <View className="flex gap-4">
              {/* New Password */}
              <View className="flex gap-2">
                <Text className="text-base font-poppins-medium">
                  New Password
                </Text>
                <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                  <TextInput
                    placeholder="Enter password"
                    className="flex-1 text-base placeholder:text-[#B7B7B7] font-poppins"
                  />
                  <Feather name="mail" size={24} color="#B7B7B7" />
                </View>
              </View>

              {/* Confirm New Password */}
              <View className="flex gap-2">
                <Text className="text-base font-poppins-medium">
                  Confirm New Password
                </Text>
                <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                  <TextInput
                    placeholder="Re-enter password"
                    className="flex-1 text-base placeholder:text-[#B7B7B7] font-poppins"
                  />
                  <Feather name="mail" size={24} color="#B7B7B7" />
                </View>
              </View>
            </View>

            <Button title="Proceed to login" onPress={handleSendLink} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

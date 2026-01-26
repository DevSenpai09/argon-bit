import Button from "@/ui/button";
import { Feather } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();

  const handleSignUp = () => {
    router.push("../sign-up/confirm-email");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "padding"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
      className="flex-1 bg-white"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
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
              <Text className="text-[32px] text-white font-poppins-semibold">
                Get Started Now
              </Text>
              <Text className="text-[18px] text-white max-w-[320px] opacity-70 font-poppins">
                Join thousands discovering a faster, more secure way to manage
                crypto.
              </Text>
            </View>
          </View>
        </View>

        <View className="p-6 flex gap-4">
          <Button
            title="Google"
            variant="outline"
            prefixIcon={
              <Image
                source={require("@/assets/images/google-icon.png")}
                className="w-6 h-6"
              />
            }
          />

          <View className="flex relative items-center gap-2">
            <View className="flex-1 w-full h-[1px] bg-[#B7B7B7] absolute top-1/2 -translate-y-1/2" />
            <Text className="font-poppins w-max bg-white px-2">
              Or sign in with
            </Text>
          </View>

          <View className="flex gap-4">
            {/* Email */}
            <View className="flex gap-2">
              <Text className="text-base font-poppins-medium">
                Email Address
              </Text>
              <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                <TextInput
                  placeholder="Enter email address"
                  className="flex-1 text-base placeholder:text-[#B7B7B7]/70 font-poppins"
                />
                <Feather name="mail" size={24} color="#B7B7B7" />
              </View>
            </View>

            {/* Password */}
            <View className="flex gap-2">
              <Text className="text-base font-poppins-medium">Password</Text>
              <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                <TextInput
                  placeholder="Enter password"
                  className="flex-1 text-base placeholder:text-[#B7B7B7]/70 font-poppins"
                />
                <Feather name="eye" size={24} color="#B7B7B7" />
              </View>
            </View>

            {/* ConfirmPassword */}
            <View className="flex gap-2">
              <Text className="text-base font-poppins-medium">
                ConfirmPassword
              </Text>
              <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                <TextInput
                  placeholder="Enter password"
                  className="flex-1 text-base placeholder:text-[#B7B7B7]/70 font-poppins"
                />
                <Feather name="eye-off" size={24} color="#B7B7B7" />
              </View>
            </View>
          </View>

          <Text className="text-[12px] font-poppins-medium text-center max-w-xs mx-auto">
            I agree to the{" "}
            <Text className="text-[#1FA747] font-semibold">
              Terms of Service
            </Text>{" "}
            and{" "}
            <Text className="text-[#1FA747] font-semibold">Privacy Policy</Text>
          </Text>

          <View className="flex gap-4">
            <Button title="Get Started" onPress={handleSignUp} />
            <Text className="text-center text-[14px] font-poppins text-[#666]">
              Already have an account?{" "}
              <Link href="../login" className="text-[#1FA747] font-semibold">
                Login
              </Link>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

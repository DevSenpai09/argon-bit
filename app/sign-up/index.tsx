import Button from "@/components/ui/Button";
import { Feather } from "@expo/vector-icons";
import { Link } from "expo-router";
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
        <View className="w-full h-80 bg-[#1FA747]">
          <Image
            source={require("../../assets/images/auth-screen-line.png")}
            className="w-full h-full absolute"
            resizeMode="contain"
          />
          <View className="p-6 flex-1 justify-between">
            <Image
              source={require("../../assets/images/logo.png")}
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
                source={require("../../assets/images/google-icon.png")}
                className="w-6 h-6"
              />
            }
          />

          <View className="flex flex-row items-center gap-2">
            <View className="flex-1 w-full h-[1px] bg-[#B7B7B7]" />
            <Text className="flex-1 text-[18px] font-poppins w-max">
              Or sign in with
            </Text>
            <View className="flex-1 w-full h-[1px] bg-[#B7B7B7]" />
          </View>

          <View className="flex gap-4">
            {/* Email */}
            <View className="flex gap-2">
              <Text className="text-[16px] font-poppins-medium">
                Email Address
              </Text>
              <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                <TextInput
                  placeholder="Enter email address"
                  className="flex-1 text-[16px] placeholder:text-[#B7B7B7]/70 font-poppins"
                />
                <Feather name="mail" size={24} color="#B7B7B7" />
              </View>
            </View>

            {/* Password */}
            <View className="flex gap-2">
              <Text className="text-[16px] font-poppins-medium">Password</Text>
              <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                <TextInput
                  placeholder="Enter password"
                  className="flex-1 text-[16px] placeholder:text-[#B7B7B7]/70 font-poppins"
                />
                <Feather name="eye" size={24} color="#B7B7B7" />
              </View>
            </View>

            {/* ConfirmPassword */}
            <View className="flex gap-2">
              <Text className="text-[16px] font-poppins-medium">
                ConfirmPassword
              </Text>
              <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                <TextInput
                  placeholder="Enter password"
                  className="flex-1 text-[16px] placeholder:text-[#B7B7B7]/70 font-poppins"
                />
                <Feather name="eye-off" size={24} color="#B7B7B7" />
              </View>
            </View>
          </View>

          <Text>I agree to the Terms of Service and Privacy Policy.</Text>

          <Link href="./confirm-email" asChild>
            <Button title="Get Started" />
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

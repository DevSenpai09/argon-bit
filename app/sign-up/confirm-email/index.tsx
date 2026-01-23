import Button from "@/components/ui/Button";
import { Feather } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useState } from "react";
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

export default function ConfirmEmailScreen() {
  const [code, setCode] = useState("");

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
        <View className="flex-1">
          <View className="w-full h-80 bg-[#1FA747]">
            <Image
              source={require("../../../assets/images/auth-screen-line.png")}
              className="w-full h-full absolute"
              resizeMode="contain"
            />
            <View className="p-6 flex-1 justify-between">
              <Link href="../" className="mb-4">
                <Feather name="arrow-left" size={28} color="white" />
              </Link>

              <View className="flex gap-1">
                <Text className="text-[32px] text-white font-poppins-semibold">
                  Verify Email
                </Text>
                <Text className="text-[18px] text-white max-w-[320px] opacity-70 font-poppins">
                  Enter the code we sent to your email address
                </Text>
              </View>
            </View>
          </View>

          <View className="p-6 flex gap-4 flex-1">
            <View className="flex gap-4">
              {/* Verification Code */}
              <View className="flex gap-2">
                <Text className="text-[16px] font-poppins-medium">
                  Verification Code
                </Text>
                <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                  <TextInput
                    placeholder="Enter 6-digit code"
                    keyboardType="number-pad"
                    maxLength={6}
                    value={code}
                    onChangeText={setCode}
                    className="flex-1 text-[16px] placeholder:text-[#B7B7B7]/70 font-poppins tracking-widest"
                  />
                  <Feather name="check-circle" size={24} color="#B7B7B7" />
                </View>
              </View>

              {/* Resend Code */}
              <View className="flex flex-row items-center justify-between">
                <Text className="text-[14px] font-poppins text-[#666]">
                  Didn't receive the code?
                </Text>
                <Text className="text-[14px] font-poppins-medium text-[#1FA747]">
                  Resend
                </Text>
              </View>
            </View>

            <View className="mt-auto gap-4">
              <Link href="./profile-details" asChild>
                <Button title="Verify Email" />
              </Link>
              <Text className="text-center text-[14px] font-poppins text-[#666]">
                We sent a verification code to your email
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

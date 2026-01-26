import Button from "@/ui/button";
import OtpInput from "@/ui/otp-input";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react"; // Added useEffect
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ConfirmEmailScreen() {
  const router = useRouter();

  const [code, setCode] = useState("");

  const [timer, setTimer] = useState(30);

  const handleResend = () => {
    setTimer(30); // Reset timer
    Alert.alert("Sent", "A new code has been sent to your email.");
    // TODO: Call your resend API here
  };

  const performVerification = (otpToVerify: string) => {
    if (otpToVerify.length !== 4) {
      Alert.alert("Invalid Code", "Please enter the full 4-digit code.");
      return;
    }
    console.log("Verifying:", otpToVerify);
    Alert.alert("OTP Code", otpToVerify);
    router.push("../sign-up/profile-details");
  };

  const handleButtonPress = () => {
    performVerification(code);
  };

  const handleOtpFilled = (filledOtp: string) => {
    performVerification(filledOtp);
  };

  useEffect(() => {
    let interval: any;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
      className="flex-1 bg-white px-5 py-20"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex gap-4">
          <TouchableOpacity
            onPress={() => router.back()}
            className="flex-row items-center gap-2"
          >
            <Feather name="chevron-left" size={20} color="#181818" />
            <Text className="text-[14px] font-poppins text-[#181818]">
              Back
            </Text>
          </TouchableOpacity>

          <View className="flex-1 gap-2 mt-4">
            <Text className="text-2xl font-poppins-semibold text-[#181818]">
              Let's verify your email
            </Text>
            <Text className="text-base font-poppins text-gray-500">
              A 4-digit code has been sent to{" "}
              <Text className="text-[#1FA747] font-poppins-bold">
                gol...son@hotmail.com.
              </Text>{" "}
              Enter it below to complete your signup.
            </Text>
          </View>

          <OtpInput
            length={4}
            onOtpSubmit={handleOtpFilled}
            onCodeChanged={(val) => setCode(val)}
          />

          <TouchableOpacity onPress={handleResend} disabled={timer > 0}>
            <Text
              className={`font-poppins-semibold ${
                timer > 0 ? "text-gray-400" : "text-[#1FA747]"
              }`}
            >
              {timer > 0 ? `Resend code in ${timer}s` : "Resend Code"}
            </Text>
          </TouchableOpacity>

          <Button
            title="Continue"
            onPress={handleButtonPress}
            className="mt-8"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

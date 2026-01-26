import Button from "@/ui/button";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProfileDetailsScreen() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");

  const handleBack = () => {
    router.back();
  };

  return (
    <View className="flex-1 bg-white">
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={{
            flexGrow: 1,
            paddingVertical: 40,
            paddingHorizontal: 20,
          }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Top Spacing Wrapper */}
          <View>
            <TouchableOpacity
              onPress={handleBack}
              className="flex-row items-center gap-2 mb-6"
            >
              <Feather name="chevron-left" size={20} color="#181818" />
              <Text className="text-[14px] font-poppins text-[#181818]">
                Back
              </Text>
            </TouchableOpacity>

            <View className="gap-2">
              <Text className="text-2xl font-poppins-semibold">
                Complete profile
              </Text>
              <Text className="text-base font-poppins text-gray-500">
                Provide your details below to complete the signing up process.
              </Text>
            </View>
          </View>

          {/* Form Fields */}
          <View className="gap-4">
            {/* First name */}
            <View className="gap-2">
              <Text className="text-base font-poppins-medium">First name</Text>
              <View className="flex-row items-center gap-2 border border-[#B7B7B7] px-4 h-14 rounded-lg">
                <TextInput
                  value={firstName}
                  onChangeText={setFirstName}
                  placeholder="Enter first name"
                  // h-full prevents vertical dragging inside the box
                  className="flex-1 h-full text-base placeholder:text-[#B7B7B7] font-poppins"
                  textAlignVertical="center" // Important for Android alignment
                />
                <Feather name="user" size={20} color="#B7B7B7" />
              </View>
            </View>

            {/* Last name */}
            <View className="gap-2">
              <Text className="text-base font-poppins-medium">Last name</Text>
              <View className="flex-row items-center gap-2 border border-[#B7B7B7] px-4 h-14 rounded-lg">
                <TextInput
                  value={lastName}
                  onChangeText={setLastName}
                  placeholder="Enter last name"
                  className="flex-1 h-full text-base placeholder:text-[#B7B7B7] font-poppins"
                  textAlignVertical="center"
                />
                <Feather name="user" size={20} color="#B7B7B7" />
              </View>
            </View>

            {/* Email */}
            <View className="gap-2">
              <Text className="text-base font-poppins-medium">
                Email Address
              </Text>
              <View className="flex-row items-center gap-2 border border-[#B7B7B7] px-4 h-14 rounded-lg">
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter email address"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="flex-1 h-full text-base placeholder:text-[#B7B7B7] font-poppins"
                  textAlignVertical="center"
                />
                <Feather name="mail" size={20} color="#B7B7B7" />
              </View>
            </View>

            {/* Phone */}
            <View className="gap-2">
              <Text className="text-base font-poppins-medium">
                Phone number
              </Text>
              <View className="flex-row items-center gap-2 border border-[#B7B7B7] px-4 h-14 rounded-lg">
                <TextInput
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  placeholder="Enter phone number"
                  keyboardType="phone-pad"
                  className="flex-1 h-full text-base placeholder:text-[#B7B7B7] font-poppins"
                  textAlignVertical="center"
                />
                <Feather name="phone" size={20} color="#B7B7B7" />
              </View>
            </View>

            {/* City */}
            <View className="gap-2">
              <Text className="text-base font-poppins-medium">City</Text>
              <View className="flex-row items-center gap-2 border border-[#B7B7B7] px-4 h-14 rounded-lg">
                <TextInput
                  value={city}
                  onChangeText={setCity}
                  placeholder="Enter city"
                  className="flex-1 h-full text-base placeholder:text-[#B7B7B7] font-poppins"
                  textAlignVertical="center"
                />
                <Feather name="map-pin" size={20} color="#B7B7B7" />
              </View>
            </View>

            {/* State */}
            <View className="gap-2">
              <Text className="text-base font-poppins-medium">State</Text>
              <View className="flex-row items-center gap-2 border border-[#B7B7B7] px-4 h-14 rounded-lg">
                <TextInput
                  value={state}
                  onChangeText={setState}
                  placeholder="Enter state"
                  className="flex-1 h-full text-base placeholder:text-[#B7B7B7] font-poppins"
                  textAlignVertical="center"
                />
                <Feather name="map-pin" size={20} color="#B7B7B7" />
              </View>
            </View>

            {/* Country */}
            <View className="gap-2">
              <Text className="text-base font-poppins-medium">Country</Text>
              <View className="flex-row items-center gap-2 border border-[#B7B7B7] px-4 h-14 rounded-lg">
                <TextInput
                  value={country}
                  onChangeText={setCountry}
                  placeholder="Enter country"
                  className="flex-1 h-full text-base placeholder:text-[#B7B7B7] font-poppins"
                  textAlignVertical="center"
                />
                <Feather name="map-pin" size={20} color="#B7B7B7" />
              </View>
            </View>

            <Button title="Continue" className="mt-6 mb-4" />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

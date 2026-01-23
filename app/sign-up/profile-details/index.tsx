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

export default function ProfileDetailsScreen() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");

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
              <Link href="../confirm-email" className="mb-4">
                <Feather name="arrow-left" size={28} color="white" />
              </Link>

              <View className="flex gap-1">
                <Text className="text-[32px] text-white font-poppins-semibold">
                  Profile Details
                </Text>
                <Text className="text-[18px] text-white max-w-[320px] opacity-70 font-poppins">
                  Complete your profile to get started
                </Text>
              </View>
            </View>
          </View>

          <View className="p-6 flex gap-4 flex-1">
            {/* Profile Picture Upload */}
            <View className="flex items-center gap-3">
              <View className="w-20 h-20 rounded-full bg-[#E8E8E8] flex items-center justify-center">
                <Feather name="user" size={48} color="#B7B7B7" />
              </View>
              <Text className="text-[14px] font-poppins-medium text-[#1FA747]">
                Add Photo
              </Text>
            </View>

            <View className="flex gap-4">
              {/* First Name */}
              <View className="flex gap-2">
                <Text className="text-[16px] font-poppins-medium">
                  First Name
                </Text>
                <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                  <TextInput
                    placeholder="Enter your first name"
                    value={firstName}
                    onChangeText={setFirstName}
                    className="flex-1 text-[16px] placeholder:text-[#B7B7B7]/70 font-poppins"
                  />
                  <Feather name="user" size={24} color="#B7B7B7" />
                </View>
              </View>

              {/* Last Name */}
              <View className="flex gap-2">
                <Text className="text-[16px] font-poppins-medium">
                  Last Name
                </Text>
                <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                  <TextInput
                    placeholder="Enter your last name"
                    value={lastName}
                    onChangeText={setLastName}
                    className="flex-1 text-[16px] placeholder:text-[#B7B7B7]/70 font-poppins"
                  />
                  <Feather name="user" size={24} color="#B7B7B7" />
                </View>
              </View>

              {/* Email Address */}
              <View className="flex gap-2">
                <Text className="text-[16px] font-poppins-medium">
                  Email Address
                </Text>
                <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                  <TextInput
                    placeholder="Enter your email address"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    className="flex-1 text-[16px] placeholder:text-[#B7B7B7]/70 font-poppins"
                  />
                  <Feather name="mail" size={24} color="#B7B7B7" />
                </View>
              </View>

              {/* Phone Number */}
              <View className="flex gap-2">
                <Text className="text-[16px] font-poppins-medium">
                  Phone Number
                </Text>
                <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                  <TextInput
                    placeholder="Enter your phone number"
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    keyboardType="phone-pad"
                    className="flex-1 text-[16px] placeholder:text-[#B7B7B7]/70 font-poppins"
                  />
                  <Feather name="phone" size={24} color="#B7B7B7" />
                </View>
              </View>

              {/* City */}
              <View className="flex gap-2">
                <Text className="text-[16px] font-poppins-medium">City</Text>
                <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                  <TextInput
                    placeholder="Enter your city"
                    value={city}
                    onChangeText={setCity}
                    className="flex-1 text-[16px] placeholder:text-[#B7B7B7]/70 font-poppins"
                  />
                  <Feather name="map-pin" size={24} color="#B7B7B7" />
                </View>
              </View>

              {/* State */}
              <View className="flex gap-2">
                <Text className="text-[16px] font-poppins-medium">State</Text>
                <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                  <TextInput
                    placeholder="Enter your state"
                    value={state}
                    onChangeText={setState}
                    className="flex-1 text-[16px] placeholder:text-[#B7B7B7]/70 font-poppins"
                  />
                  <Feather name="map-pin" size={24} color="#B7B7B7" />
                </View>
              </View>

              {/* Country */}
              <View className="flex gap-2">
                <Text className="text-[16px] font-poppins-medium">Country</Text>
                <View className="flex flex-row items-center gap-2 border border-[#B7B7B7] px-4 rounded-lg">
                  <TextInput
                    placeholder="Enter your country"
                    value={country}
                    onChangeText={setCountry}
                    className="flex-1 text-[16px] placeholder:text-[#B7B7B7]/70 font-poppins"
                  />
                  <Feather name="globe" size={24} color="#B7B7B7" />
                </View>
              </View>
            </View>

            <View className="mt-auto gap-4">
              <Link href="/" asChild>
                <Button title="Complete Profile" />
              </Link>
              <Text className="text-center text-[14px] font-poppins text-[#666]">
                You can update these details anytime in settings
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

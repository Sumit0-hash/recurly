import { View, Text } from "react-native";
import React from "react";

const Onboarding = () => {
  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <Text className="text-4xl font-extrabold text-blue-600">
        Onboarding
      </Text>
      <Text className="mt-2 text-base text-gray-500 text-center">
        Welcome to the app!
      </Text>
    </View>
  );
};

export default Onboarding;
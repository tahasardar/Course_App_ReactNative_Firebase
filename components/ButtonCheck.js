import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import Fonts from "../styles/Fonts";

export default function ButtonCheck({ Check }) {
  return (
    <View className="items-center mb-2.5">
      <TouchableOpacity
        onPress={Check}
        className="bg-green-600  items-center h-10 justify-center w-[90%] rounded-full"
      >
        <Text style={[Fonts.rabar]} className="text-white text-lg">
          پشت راستم
        </Text>
      </TouchableOpacity>
    </View>
  );
}

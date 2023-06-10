import { View, Text } from "react-native";
import React from "react";
import Fonts from "../styles/Fonts";
import { useTheme } from "@react-navigation/native";
import { MaterialCommunityIcons} from "@expo/vector-icons";
export default function TitleandQuestion({ title, question }) {
  const { colors } = useTheme();
  return (
    <View className="mt-4 mx-4 space-y-4">
      <Text
        className="text-lg text-right"
        style={[Fonts.rabar, { color: colors.text }]}
      >
        {title}
      </Text>
      <View className="flex-row justify-end items-center space-x-4">
        <Text
          className="text-base text-right"
          style={[Fonts.rabar, { color: colors.text }]}
        >
          {question}
        </Text>
        <MaterialCommunityIcons
          color={colors.placeholderColor}
          name="label"
          size={20}
        />
      </View>
    </View>
  );
}

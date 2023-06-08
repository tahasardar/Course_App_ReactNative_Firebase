import { View, Text } from "react-native";
import React from "react";
import Fonts from "../styles/Fonts";
import { useTheme } from "@react-navigation/native";
import { AntDesign } from "@expo/vector-icons";
export default function Title({ text }) {
  const { colors } = useTheme();
  return (
    <View className="flex-row justify-end mx-4 space-x-3">
      <Text style={[Fonts.rabar, { color: colors.text }]}>{text}</Text>
      <AntDesign name="staro" size={20} color={colors.placeholderColor} />
    </View>
  );
}

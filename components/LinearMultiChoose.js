import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "@react-navigation/native";
import Fonts from "../styles/Fonts";

export default function LinearMultiChoose({ action, CTX, item, questionType }) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      onPress={action}
      className={`
    ${CTX.id === item.id ? "border-green-600" : "border-indigo-200"}
  items-center justify-center my-2 p-3 mx-4 rounded-full border-[2px] 
  `}
    >
      <Text
        style={[Fonts.rabar, { color: colors.text }]}
        className={`text-lg capitalize
   
    `}
      >
        {questionType === "en" ? item.ku : item.en}
      </Text>
    </TouchableOpacity>
  );
}

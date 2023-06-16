import { View, Text } from "react-native";
import React from "react";
import { TextInput } from "react-native";
import { useTheme } from "@react-navigation/native";
import Fonts from "../styles/Fonts";

export default function TextSubmitInput({
  action,
  LearnType,
  translation,
  onChangeText,
  ArrayData,
  randomNum,
}) {
  const { colors } = useTheme();
  return (
    <TextInput
      blurOnSubmit
      returnKeyType="done"
      onSubmitEditing={action}
      multiline
      focusable={false}
      value={translation}
      placeholderTextColor={colors.placeholderColor}
      onChangeText={onChangeText}
      disableFullscreenUI
      style={[
        Fonts.rabar,
        { color: colors.text, backgroundColor: colors.card },
      ]}
      className={`border border-gray-300 mx-4
                h-min  p-4 mt-6 bg-gray-100 
                text-lg rounded-2xl ${
                  ArrayData[randomNum].questionType === "en" &&
                  LearnType !== "Listening"
                    ? "text-right"
                    : "text-left"
                }`}
      placeholder={
        ArrayData[randomNum].questionType === "en" && LearnType !== "Listening"
          ? "ب کوردی بنڤیسە"
          : "ب ئینگلیزی بنڤیسە"
      }
    />
  );
}

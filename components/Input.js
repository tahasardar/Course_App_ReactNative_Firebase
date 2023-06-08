import React from "react";
import { TextInput } from "react-native-paper";
import Fonts from "../styles/Fonts";
import { useTheme } from "@react-navigation/native";
export default function Input({
  pholder,
  isPassword,
  icon,
  onTextChange,
  right,
  type,
}) {
  const { colors } = useTheme();
  return right ? (
    <TextInput
      style={{ backgroundColor: colors.card }}
      onChangeText={onTextChange}
      placeholderTextColor={colors.placeholderColor}
      right={<TextInput.Icon icon={() => icon} />}
      className="min-w-full text-right mt-2"
      contentStyle={[Fonts.rabar,{color:colors.text}]}
      mode="outlined"
      keyboardType={type}
      placeholder={pholder}
    />
  ) : (
    <TextInput
      style={{ backgroundColor: colors.card }}
      onChangeText={onTextChange}
      keyboardType={type}
      secureTextEntry={isPassword}
      placeholderTextColor={colors.placeholderColor}
      left={<TextInput.Icon icon={() => icon} />}
      className="min-w-full text-right mt-2"
      contentStyle={[Fonts.rabar,{color:colors.text}]}
      mode="outlined"
      placeholder={pholder}
    />
  );
}

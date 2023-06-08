import React from "react";
import { TextInput } from "react-native-paper";
import Fonts from "../styles/Fonts";
export default function Input({
  pholder,
  isPassword,
  icon,
  onTextChange,
  right,
  type,
}) {
  return right ? (
    <TextInput
      onChangeText={onTextChange}
      placeholderTextColor={"indigo"}
      right={<TextInput.Icon icon={() => icon} />}
      className="min-w-full text-right mt-2"
      contentStyle={Fonts.rabar}
      mode="outlined"
      keyboardType={type}
      placeholder={pholder}
    />
  ) : (
    <TextInput
      onChangeText={onTextChange}
      keyboardType={type}
      secureTextEntry={isPassword}
      placeholderTextColor={"indigo"}
      left={<TextInput.Icon icon={() => icon} />}
      className="min-w-full text-right mt-2"
      contentStyle={Fonts.rabar}
      mode="outlined"
      placeholder={pholder}
    />
  );
}

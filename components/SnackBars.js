import { View, Text } from "react-native";
import React from "react";
import { Snackbar } from "react-native-paper";
import { AntDesign } from "@expo/vector-icons";
import Fonts from "../styles/Fonts";

export default function SnackBars({ text,visible }) {
  return (
    <Snackbar
      visible={visible}
      children={
        <View className="flex-row  items-center justify-between">
          <AntDesign name="infocirlce" color={"white"} size={20} />
          <Text style={Fonts.rabar} className="text-white">
            {text}
          </Text>
        </View>
      }
    />
  );
}

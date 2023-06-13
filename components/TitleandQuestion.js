import { View, Text, TouchableOpacity, Platform } from "react-native";
import React, { useState } from "react";
import Fonts from "../styles/Fonts";
import { useTheme } from "@react-navigation/native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tooltip } from "react-native-elements";
import { Speak } from "../functions/Function";
export default function TitleandQuestion({ title, question, answer }) {
  const [toolTipVisible, setToolTipVisible] = useState(false);
  const { colors } = useTheme();
  const th = useTheme();
  return (
    <View className="mt-4 mx-4 space-y-4">
      <Text
        className="text-lg text-right"
        style={[Fonts.rabar, { color: colors.text }]}
      >
        {title}
      </Text>
      <View className="flex-row justify-end items-center space-x-4">
        <Tooltip
          onOpen={() => Speak(question)}
          theme={th}
          backgroundColor="#ddd"
          overlayColor="transparent"
          containerStyle={{
            borderRadius: 100,
            alignItems: "center",
            justifyContent: "center",
          }}
          popover={
            <Text className="capitalize" style={[Fonts.rabar]}>
              {answer}
            </Text>
          }
        >
          <View className={`border-b-2   border-spacing-2 border-indigo-500`}>
            <Text
              className="text-[18px]  capitalize z-auto text-right"
              style={[Fonts.rabar, { color: colors.text }]}
            >
              {question}
            </Text>
          </View>
        </Tooltip>
        <MaterialCommunityIcons
          color={colors.placeholderColor}
          name={"translate"}
          size={22}
        />
      </View>
    </View>
  );
}

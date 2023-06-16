import { View, Text } from "react-native";
import React from "react";
import { useTheme } from "@react-navigation/native";
import Fonts from "../styles/Fonts";
import { Speak } from "../functions/Function";
import {FontAwesome} from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import { ThemedButton } from "react-native-really-awesome-button";
export default function Listening({ArrayData,randomNum}) {
    const {colors}=useTheme();

  return (
    <View>
      <Text
        className="text-lg text-right m-6"
        style={[Fonts.rabar, { color: colors.text }]}
      >
        گوهداربە و بنڤیسە
      </Text>
      <View className="justify-center m-4 space-x-4 items-center flex-row">
        <ThemedButton
          progressLoadingTime={false}
          height={100}
          width={100}
          progress={false}
          name={"rick"}
          type="messenger"
          onPress={() => Speak(ArrayData[randomNum].question)}
        >
          <FontAwesome name="volume-up" size={40} color={"white"} />
        </ThemedButton>
        <ThemedButton
          progressLoadingTime={false}
          height={80}
          width={80}
          progress={false}
          name={"rick"}
          type="messenger"
          onPress={() => {
            Speech.speak(ArrayData[randomNum].question, {
              rate: 0.1,
            });
          }}
        >
          <FontAwesome name="volume-down" size={40} color={"white"} />
        </ThemedButton>
      </View>
    </View>
  );
}

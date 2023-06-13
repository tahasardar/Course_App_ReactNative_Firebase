import { View, Text, TouchableOpacity, Dimensions, Image } from "react-native";
import React, { useContext } from "react";
import { Scontext } from "../context/SelectContext";
import Fonts from "../styles/Fonts";
import { useTheme } from "@react-navigation/native";
export default function MultiChooseItem({ action, item,questionType }) {
  const { width, height } = Dimensions.get("screen");
  const CTX = useContext(Scontext);
  const { colors } = useTheme();
  return (
    <View className="mx-auto">
      <TouchableOpacity
        style={{
          width: Math.trunc(width / 2.5),
          height: Math.trunc(width / 1.8),
        }}
        onPress={action}
        className={`border-indigo-100  
              my-4 mx-auto border-[2px] 
              rounded-2xl items-center justify-center
              ${CTX.id === item.id ? "border-green-600" : ""}
              `}
      >
        <Image
          resizeMode="contain"
          className="w-24 h-24 m-4 "
          source={{
            uri: item.img,
          }}
        />

        <View className="absolute bottom-1 left-3">
          <Text
            className="text-[16px] capitalize"
            style={[Fonts.rabar, { color: colors.text }]}
          >
           {questionType === "en" ? item.ku : item.en}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

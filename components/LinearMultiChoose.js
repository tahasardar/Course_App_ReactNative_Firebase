import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "@react-navigation/native";
import Fonts from "../styles/Fonts";
import { TouchableWithoutFeedback } from "react-native";
import { Animated } from "react-native";
import { handleAirhorn, handleButtonUp } from "../functions/handle";
import { useRef } from "react";

export default function LinearMultiChoose({ action, CTX, item, questionType }) {
  const { colors } = useTheme();
  const slideAnimation = useRef(new Animated.Value(0)).current;
  
  const inner = {
    borderRadius: slideAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [300, 0],
    }),
  };
  const heightStyle = {
    marginTop: slideAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [-2, 0],
    }),
    paddingBottom: slideAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [2, 0],
    }),
  };
  return (
    <View className="items-center mt-1 mb-2 justify-center">
    <TouchableWithoutFeedback
      onPress={action}
      onPressIn={()=>handleAirhorn(slideAnimation)}
      onPressOut={()=>handleButtonUp(slideAnimation)}
    >
      <View className="w-[90%] h-14">
        <View className="rounded-full">
          <Animated.View
            className={`rounded-full ${CTX.id === item.id ? "bg-green-600 border-green-600" : "bg-gray-200 border-gray-200"} border-[2px] `}
            style={[heightStyle]}
          >
            <Animated.View
              className={`rounded-full h-full justify-center items-center `}
              style={[inner,{backgroundColor:colors.background}]}
            >
              <Text
                style={[Fonts.rabar,{color:colors.text}]}
                className="text-lg capitalize mt-1"
              >
                {questionType === "en" ? item.ku : item.en}
              </Text>
            </Animated.View>
          </Animated.View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  </View>
  //   <TouchableOpacity
  //     onPress={action}
  //     className={`
  //   ${CTX.id === item.id ? "border-green-600" : "border-indigo-200"}
  // items-center justify-center my-2 p-3 mx-4 rounded-full border-[2px] 
  // `}
  //   >
  //     <Text
  //       style={[Fonts.rabar, { color: colors.text }]}
  //       className={`text-lg capitalize
   
  //   `}
  //     >
  //       {questionType === "en" ? item.ku : item.en}
  //     </Text>
  //   </TouchableOpacity>
  );
}

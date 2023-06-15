import { View, Text, TouchableOpacity, Dimensions, Image } from "react-native";
import React, { useContext } from "react";
import { Scontext } from "../context/SelectContext";
import Fonts from "../styles/Fonts";
import { useTheme } from "@react-navigation/native";
import { handleAirhorn, handleButtonUp } from "../functions/handle";
import { useRef } from "react";
import { TouchableWithoutFeedback } from "react-native";
import { Animated } from "react-native";
export default function MultiChooseItem({ action, item, questionType }) {
  const { width } = Dimensions.get("screen");
  const CTX = useContext(Scontext);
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
    <View className="mx-auto my-3.5">
      <TouchableWithoutFeedback
        className="mx-auto"
        onPress={action}
        onPressIn={() => handleAirhorn(slideAnimation)}
        onPressOut={() => handleButtonUp(slideAnimation)}
      >
        <View
          style={{
            width: Math.trunc(width / 2.5),
            height: Math.trunc(width / 1.8),
          }}
        >
          <View className="rounded-3xl">
            <Animated.View
              className={`rounded-3xl ${
                CTX.id === item.id
                  ? "bg-green-600  border-green-600"
                  : "bg-gray-200  border-gray-200"
              } border-[2px] `}
              style={[heightStyle]}
            >
              <Animated.View
                className={`rounded-3xl relative h-full justify-center  items-center `}
                style={[inner, { backgroundColor: colors.card }]}
              >
                <Image
                  resizeMode="contain"
                  className="w-24 h-24 m-4"
                  source={{
                    uri: item.img,
                  }}
                />
                <View
                  className={`absolute bottom-2 ${
                    questionType === "en" ? "right-4" : "left-4"
                  }`}
                >
                  <Text
                    className="text-[16px] capitalize"
                    style={[Fonts.rabar, { color: colors.text }]}
                  >
                    {questionType === "en" ? item.ku : item.en}
                  </Text>
                </View>
              </Animated.View>
            </Animated.View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
    // <View className="mx-auto">
    //   <TouchableOpacity
    //     style={{
    //       width: Math.trunc(width / 2.5),
    //       height: Math.trunc(width / 1.8),
    //     }}
    //     onPress={action}
    //     className={`border-indigo-100
    //           my-4 mx-auto border-[2px]
    //           rounded-2xl items-center justify-center
    //           ${CTX.id === item.id ? "border-green-600" : ""}
    //           `}
    //   >
    //     <Image
    //       resizeMode="contain"
    //       className="w-24 h-24 m-4 "
    //       source={{
    //         uri: item.img,
    //       }}
    //     />

    //     <View className="absolute bottom-1 left-3">
    //       <Text
    //         className="text-[16px] capitalize"
    //         style={[Fonts.rabar, { color: colors.text }]}
    //       >
    //        {questionType === "en" ? item.ku : item.en}
    //       </Text>
    //     </View>
    //   </TouchableOpacity>
    // </View>
  );
}

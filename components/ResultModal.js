import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "@react-navigation/native";
import ReactNativeModal from "react-native-modal";
import Fonts from "../styles/Fonts";

export default function ResultModal({
  visible,
  action,
  isCorrect,
  correctAnswer,
}) {
  const { width, height } = Dimensions.get("screen");

  const theme = useTheme();
  return (
    <ReactNativeModal
      renderToHardwareTextureAndroid
      removeClippedSubviews
      backdropOpacity={0.3}
      deviceHeight={height}
      deviceWidth={1}
      style={{ flex: 1, flexDirection: "column", justifyContent: "flex-end" }}
      animationIn={"slideInUp"}
      isVisible={visible}
      children={
        <View
          className={`${
            isCorrect ? "bg-green-600" : "bg-red-600"
          }  justify-center`}
        >
          <Text
            style={[Fonts.rabar]}
            className="p-4 text-right text-white text-lg"
          >
            {isCorrect ? "دەست خوش" : "خەلەتە 😒"}
          </Text>
          {!isCorrect && (
            <Text
              style={[Fonts.rabar]}
              className="px-4 capitalize text-right text-white text-lg"
            >
              {correctAnswer} : بەرسڤ
            </Text>
          )}
          <TouchableOpacity
            onPress={action}
            className={`${
              isCorrect ? "bg-green-700" : "bg-red-700"
            } items-center p-2 m-4 rounded-full shadow-2xl drop-shadow-2xl `}
          >
            <Text style={[Fonts.rabar]} className="text-white text-lg">
              دیڤدا
            </Text>
          </TouchableOpacity>
        </View>
      }
    ></ReactNativeModal>
  );
}

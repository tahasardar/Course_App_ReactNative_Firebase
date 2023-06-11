import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "@react-navigation/native";
import ReactNativeModal from "react-native-modal";
import Fonts from "../styles/Fonts";
import AwesomeButton from "react-native-really-awesome-button";
import { MD2Colors } from "react-native-paper";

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
            isCorrect ? "bg-green-600" : "bg-red-500"
          }  justify-center rounded-tl-xl rounded-tr-xl`}
        >
          <Text
            style={[Fonts.rabar]}
            className="p-4 text-right text-white text-lg"
          >
            {isCorrect ? "دەست خوش" : "خەلەتە"}
          </Text>
          {!isCorrect && (
            <Text
              style={[Fonts.rabar]}
              className="px-4 capitalize text-right text-white text-lg"
            >
              {correctAnswer} : بەرسڤ
            </Text>
          )}
          <View className="items-center mt-3">
            <AwesomeButton
              debouncedPressTime={0}
              progressLoadingTime={0}
              dangerouslySetPressableProps={false}
              style={{ marginHorizontal: 10, marginBottom: 10 }}
              backgroundActive={
                isCorrect ? MD2Colors.green700 : MD2Colors.red700
              }
              borderRadius={50}
              height={50}
              backgroundColor={
                isCorrect ? MD2Colors.green700 : MD2Colors.red700
              }
              backgroundDarker={
                isCorrect ? MD2Colors.green800 : MD2Colors.red800
              }
              animatedPlaceholder
              width={350}
              backgroundShadow="transparent"
              onPress={action}
            >
              <Text
                className="text-lg"
                style={[Fonts.rabar, { color: "white" }]}
              >
                دیڤدا
              </Text>
            </AwesomeButton>
          </View>
        </View>
      }
    ></ReactNativeModal>
  );
}

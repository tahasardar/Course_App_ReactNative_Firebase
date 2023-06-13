import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "@react-navigation/native";
import ReactNativeModal from "react-native-modal";
import Fonts from "../styles/Fonts";
import AwesomeButton, {
  ThemedButton,
} from "react-native-really-awesome-button";
import { MD2Colors } from "react-native-paper";

export default function ResultModal({
  visible,
  action,
  isCorrect,
  correctAnswer,
}) {
  const { width, height } = Dimensions.get("screen");

  const {colors} = useTheme();
  return (
    <ReactNativeModal
      renderToHardwareTextureAndroid
      removeClippedSubviews
      backdropOpacity={0.3}
      deviceHeight={height}
      deviceWidth={1}
      animationOut={"bounceOutDown"}
      style={{ flex: 1, flexDirection: "column", justifyContent: "flex-end" }}
      animationIn={"bounceInUp"}
      isVisible={visible}
      children={
        <View
        style={{backgroundColor:colors.card}}
          className={`border-t-[1px] border-gray-200 justify-center rounded-tl-xl rounded-tr-xl`}
        >
          <Text
            style={[Fonts.rabar]}
            className={`p-4 text-right ${
              isCorrect ? "text-green-600" : "text-red-600"
            } text-lg`}
          >
            {isCorrect ? "دەست خوش" : "خەلەتە"}
          </Text>
          {!isCorrect && (
            <Text
              style={[Fonts.rabar]}
              className="px-4 capitalize text-right text-red-600 text-lg"
            >
              {"بەرسف : " + correctAnswer}
            </Text>
          )}
          <View className="items-center mt-3">
            <ThemedButton
              name={"rick"}
              springRelease
              width={350}
              style={{
                marginBottom: 10,
              }}
              backgroundShadow="transparent"
              backgroundColor={
                isCorrect ? MD2Colors.green700 : MD2Colors.red700
              }
              backgroundDarker={
                isCorrect ? MD2Colors.green800 : MD2Colors.red800
              }
              onPress={action}
              type="primary"
            >
              <Text
                className="text-lg"
                style={[Fonts.rabar, { color: "white" }]}
              >
                دیڤدا
              </Text>
            </ThemedButton>
          </View>
        </View>
      }
    ></ReactNativeModal>
  );
}

import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
} from "react-native";
import React, { useRef } from "react";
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
  const slideAnimation = useRef(new Animated.Value(0)).current;

  handleAirhorn = async () => {
    try {
      Animated.timing(slideAnimation, {
        toValue: 1,
        duration: 100,
        useNativeDriver: false,
      }).start();
    } catch (e) {}
  };
  handleButtonUp = () => {
    Animated.timing(slideAnimation, {
      toValue: 0,
      duration: 50,
      useNativeDriver: false,
    }).start();
  };
  const inner = {
    borderRadius: slideAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [15, 0],
    }),
  };
  const heightStyle = {
    marginTop: slideAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [-8, 0],
    }),
    paddingBottom: slideAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [8, 0],
    }),
  };
  const { colors } = useTheme();
  return (
    <ReactNativeModal
      renderToHardwareTextureAndroid
      removeClippedSubviews
      backdropOpacity={0.3}
      deviceHeight={height}
      deviceWidth={1}
      animationOut={"fadeOut"}
      style={{ flex: 1, flexDirection: "column", justifyContent: "flex-end" }}
      animationIn={"bounceInUp"}
      isVisible={visible}
      children={
        <View
          style={{ backgroundColor: colors.card }}
          className={`border-t-[1px] border-gray-200 justify-center rounded-tl-xl rounded-tr-xl`}
        >
          <Text
            style={[Fonts.rabar]}
            className={`p-4 text-right ${
              isCorrect ? "text-green-600" : "text-red-700"
            } text-lg`}
          >
            {isCorrect ? "دەست خوش" : "خەلەتە"}
          </Text>
          {!isCorrect && (
            <Text
              style={[Fonts.rabar]}
              className="px-4 capitalize text-right text-red-700 text-lg"
            >
              {"بەرسف : " + correctAnswer}
            </Text>
          )}

          <View className="items-center m-3 justify-center">
            <TouchableWithoutFeedback
              onPress={action}
              onPressIn={handleAirhorn}
              onPressOut={handleButtonUp}
            >
              <View className="w-[90%] h-14">
                <View className="rounded-full">
                  <Animated.View
                    className={`rounded-full  ${
                      isCorrect ? "bg-green-700" : "bg-red-700"
                    }`}
                    style={[heightStyle]}
                  >
                    <Animated.View
                      className={`rounded-full h-full justify-center items-center ${
                        isCorrect ? "bg-green-600" : "bg-red-600"
                      }`}
                      style={[inner]}
                    >
                      <Text
                        style={[Fonts.rabar]}
                        className="text-white text-lg"
                      >
                        دیڤدا
                      </Text>
                    </Animated.View>
                  </Animated.View>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </View>
      }
    ></ReactNativeModal>
  );
}

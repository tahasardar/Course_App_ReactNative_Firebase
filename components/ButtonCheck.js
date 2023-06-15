import { View, Text, TouchableOpacity } from "react-native";
import React, { useContext, useEffect, useState } from "react";
import Fonts from "../styles/Fonts";

import { ThemedButton } from "react-native-really-awesome-button";
import { Scontext } from "../context/SelectContext";
import { TouchableWithoutFeedback } from "react-native";
import { Animated } from "react-native";
import { StyleSheet } from "react-native";
import { useRef } from "react";
export default function ButtonCheck({ Check, trans, isCheck }) {
  const CTX = useContext(Scontext);
  const slideAnimation = useRef(new Animated.Value(0)).current;
  const [disabled, setDisabled] = useState();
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
  return (
    <View className="items-center m-3 justify-center">
      <TouchableWithoutFeedback
        onPress={Check}
        disabled={CTX.id === "" && trans === ""}
        onPressIn={handleAirhorn}
        onPressOut={handleButtonUp}
      >
        <View className="w-[90%] h-14">
          <View className="rounded-full">
            <Animated.View
              className={`rounded-full ${
                CTX.id === "" && trans === "" ? "bg-gray-500" : "bg-green-700"
              }`}
              style={[heightStyle]}
            >
              <Animated.View
                className={`rounded-full h-full justify-center items-center ${
                  CTX.id === "" && trans === "" ? "bg-gray-400" : "bg-green-600"
                }`}
                style={[inner]}
              >
                <Text style={[Fonts.rabar]} className="text-white text-lg">
                  پشت راستم
                </Text>
              </Animated.View>
            </Animated.View>
          </View>
        </View>
      </TouchableWithoutFeedback>
      {/* <ThemedButton
        debouncedPressTime={10000}
        name={"rick"}
        springRelease
        width={350}
        onPress={Check}
        borderWidth={0}
        disabled={CTX.id === "" && trans === ""}
        style={{
          marginBottom: 10,
        }}
        backgroundShadow="transparent"
        backgroundColor={
          CTX.id !== "" || trans !== "" ? MD2Colors.green600 : MD2Colors.grey500
        }
        backgroundDarker={
          CTX.id !== "" || trans !== "" ? MD2Colors.green700 : MD2Colors.grey600
        }
        type="primary"
      >
        <Text className="text-lg" style={[Fonts.rabar, { color: "white" }]}>
          پشت راستم
        </Text>
      </ThemedButton> */}
    </View>
  );
}

import { View, Text, TouchableOpacity } from "react-native";
import React, { useContext } from "react";
import Fonts from "../styles/Fonts";
import AwesomeButton from "react-native-really-awesome-button";

import { MD2Colors } from "react-native-paper";
import { Scontext } from "../context/SelectContext";
export default function ButtonCheck({ Check, trans, isCheck }) {
  const CTX = useContext(Scontext);
  return (
    <View className="items-center">
      <AwesomeButton
        springRelease
        debouncedPressTime={0}
        progressLoadingTime={0}
        disabled={CTX.id === "" && trans === ""}
        style={{ marginHorizontal: 10, marginBottom: 10 }}
        borderRadius={50}
        height={50}
        backgroundColor={CTX.id !== "" || trans !== ""?MD2Colors.green600:MD2Colors.grey500}
        backgroundDarker={CTX.id !== "" || trans !== ""?MD2Colors.green700:MD2Colors.grey600}
        animatedPlaceholder
        width={350}
        backgroundShadow="transparent"
        onPress={Check}
      >
        <Text className="text-lg" style={[Fonts.rabar, { color: "white" }]}>
          پشت راستم
        </Text>
      </AwesomeButton>
    </View>
  );
}

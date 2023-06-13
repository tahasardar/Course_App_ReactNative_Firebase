import { View, Text, TouchableOpacity } from "react-native";
import React, { useContext, useEffect, useState } from "react";
import Fonts from "../styles/Fonts";
import AwesomeButton, {
  ThemedButton,
} from "react-native-really-awesome-button";
import { MD2Colors } from "react-native-paper";
import { Scontext } from "../context/SelectContext";
import { TouchableWithoutFeedback } from "react-native";
export default function ButtonCheck({ Check, trans, isCheck }) {
  const CTX = useContext(Scontext);
  const [longPress, setLongPress] = useState(false);
  useEffect(() => {
    let cancelLongPressTimeout;

    if (!longPress) {
      cancelLongPressTimeout = setTimeout(() => {
        setLongPress(true);
        // Additional logic to handle the long press action
      }, 800); // Adjust the duration as per your needs
    }

    return () => clearTimeout(cancelLongPressTimeout);
  }, [longPress]);
  return (
    <View className="items-center">
      <ThemedButton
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
      </ThemedButton>
    </View>
  );
}

import {
  View,
  SafeAreaView,
  Image,
  KeyboardAvoidingView,
  Text,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Input from "../components/Input";
import Button from "../components/Button";
import { SignIn } from "../functions/Function";
import SnackBars from "../components/SnackBars";
import { useTheme } from "@react-navigation/native";
export default function LogIn() {
  const [isFocus, setIsFocus] = useState(false);
  const [visible, setVisible] = useState(false);
  const [showLoad, setShowLoad] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  function changeVisible() {
    setIsFocus(!isFocus);
  }
  function _SignIn() {
    SignIn(email, password, setVisible, setMsg, setShowLoad);
  }
  const { colors } = useTheme();
  const keyboardBehavior = Platform.OS === "ios" ? "padding" : "height";
  return (
    <>
      <StatusBar style="auto" animated hideTransitionAnimation="slide" />
      <KeyboardAvoidingView
        behavior={keyboardBehavior}
        className="flex-1 items-center justify-center"
      >
        <View className="items-center">
          <Image
            className="w-52 h-16"
            source={require("../assets/icourse.png")}
          />
          <View className="items-center mx-8 flex-col">
            <Input
              right={true}
              icon={
                <MaterialCommunityIcons
                  name="email-outline"
                  size={20}
                  color={colors.placeholderColor}
                />
              }
              pholder={"ئیمێل"}
              onTextChange={(e) => setEmail(e)}
              type={"email-address"}
            />
            <Input
              isPassword={!isFocus}
              icon={
                <MaterialCommunityIcons
                  onPress={changeVisible}
                  name={isFocus ? "eye-off" : "eye"}
                  size={20}
                  color={colors.placeholderColor}
                />
              }
              pholder={"پاسورد"}
              onTextChange={(e) => setPassword(e)}
            />
            <View className="mt-4">
              <Button visible={showLoad} aciton={_SignIn} name={"چوونە ژوور"} />
            </View>
          </View>
        </View>
        <SnackBars visible={visible} text={msg} />
      </KeyboardAvoidingView>
    </>
  );
}

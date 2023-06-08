import { View, SafeAreaView, Image } from "react-native";
import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import Input from "../components/Input";
import Button from "../components/Button";
import { SignUps } from "../functions/Function";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import SnackBars from "../components/SnackBars";
export default function SignUp() {
  const [isFocus, setIsFocus] = useState(false);
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visibile, setVisibile] = useState(false);
  const [showLoad, setShowLoad] = useState(false);
  const [msg, setMsg] = useState("");
  function changeVisible() {
    setIsFocus(!isFocus);
  }
  function register() {
    SignUps(email, password, fname, lname, setMsg, setVisibile, setShowLoad);
  }
  return (
    <>
      <StatusBar style="auto" animated hideTransitionAnimation="slide" />
      <SafeAreaView className="flex-1 items-center justify-center">
        <View className="items-center">
          <Image
            className="w-52 h-16"
            source={require("../assets/icourse.png")}
          />
          <View className="mx-8">
            <Input
              pholder={"ناڤێ تە یێ دەستپێکێ"}
              isPassword={false}
              onTextChange={(e) => setFname(e)}
              right={true}
              icon={<Feather name="user" color={"indigo"} size={20} />}
            />
            <Input
              pholder={"ناڤێ تە یێ دوماهیکێ"}
              isPassword={false}
              onTextChange={(e) => setLname(e)}
              right={true}
              icon={<Feather name="user-check" color={"indigo"} size={20} />}
            />
            <Input
              pholder={"ئیمێلەکی بدانە"}
              isPassword={false}
              onTextChange={(e) => setEmail(e)}
              right={true}
              type={"email-address"}
              icon={
                <MaterialCommunityIcons
                  name="email-outline"
                  color={"indigo"}
                  size={20}
                />
              }
            />
            <Input
              isPassword={!isFocus}
              icon={
                <MaterialCommunityIcons
                  onPress={changeVisible}
                  name={isFocus ? "eye-off" : "eye"}
                  size={20}
                  color={"indigo"}
                />
              }
              pholder={"پاسوردەکی دروست بکە"}
              onTextChange={(e) => setPassword(e)}
            />
          </View>
          <View className="mx-8 mt-4 items-center">
            <Button visible={showLoad} aciton={register} name={"تومارکرن"} />
          </View>
        </View>

        <SnackBars visible={visibile} text={msg} />
      </SafeAreaView>
    </>
  );
}

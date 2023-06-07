import { View, SafeAreaView, Image, Text } from "react-native";
import React, { useEffect, useLayoutEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Input from "../components/Input";
import Button from "../components/Button";
import { validateEmail } from "../functions/Validation";
import SnackBars from "../components/SnackBars";
import { firebase } from "../Firebase";
import { useNavigation, CommonActions } from "@react-navigation/native";
export default function LogIn() {
  const [isFocus, setIsFocus] = useState(false);
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigation();
  function changeVisible() {
    setIsFocus(!isFocus);
  }

  function SignIn(emails, passwords) {
    setVisible(false);
    if (emails.length > 0) {
      if (passwords.length > 0) {
        if (validateEmail(emails)) {
          firebase
            .auth()
            .fetchSignInMethodsForEmail(emails)
            .then((e) => {
              if (e.length != 0) {
                firebase
                  .auth()
                  .signInWithEmailAndPassword(emails, passwords)
                  .then((e) => {
                    nav.replace("Dash");
                    setVisible(false);
                    const a = CommonActions.reset({
                      index: 0,
                      routes: [{ name: "Dash" }],
                    });
                    nav.dispatch(a);
                  })
                  .catch((e) => {
                    setMsg("پاسورد یێ خەلەتە");
                    setVisible(true);
                    return;
                  });
              } else {
                setMsg("no email");
                setVisible(true);
                return;
              }
            });
        } else {
          setMsg("شیوازێ ئیمێلی نە یێ دروستە");
          setVisible(true);
          return;
        }
      } else {
        setMsg("پاسوردی بدانە");
        setVisible(true);
        return;
      }
    } else {
      setMsg("ئیمێلی  بدانە");
      setVisible(true);
      return;
    }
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
          <View className="items-center mx-8 flex-col">
            <Input
              right={true}
              icon={
                <MaterialCommunityIcons
                  name="email-outline"
                  size={20}
                  color={"indigo"}
                />
              }
              pholder={"ئیمێل"}
              onTextChange={(e) => setEmail(e)}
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
              pholder={"پاسورد"}
              onTextChange={(e) => setPassword(e)}
            />
            <View className="mt-4">
              <Button
                aciton={() => SignIn(email, password)}
                name={"چوونە ژوور"}
              />
            </View>
          </View>
        </View>
        <SnackBars visible={visible} text={msg} />
      </SafeAreaView>
    </>
  );
}

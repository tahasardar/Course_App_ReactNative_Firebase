import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  AppState,
} from "react-native";
import React, { useCallback, useEffect, useLayoutEffect } from "react";
import Fonts from "../styles/Fonts";
import { firebase } from "../Firebase";
import { useNavigation, useTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
export default function Main() {
  const { colors } = useTheme();
  const nav = useNavigation();
  useEffect(() => {
    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        AsyncStorage.setItem("islogin", "Dash");
        nav.reset({
          index: 0,
          routes: [{ name: "Dash" }],
        });
      } else {
        AsyncStorage.setItem("islogin", "Home");
      }
    });
  }, []);
  function goToSignIn() {
    nav.navigate("LogIn");
  }
  function goToSignUp() {
    nav.navigate("SignUp");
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
          <Text
            style={[Fonts.rabar, { color: colors.text }]}
            className="text-xl mb-2"
          >
            ب خێرهاتی بەرێز
          </Text>
          <Text
            style={[Fonts.rabar, { color: colors.text }]}
            className="text-center mx-10"
          >
            ئەڤ پروگرامە یێ گرێدایە ب فێربونا زمانێ ئینگلیزی ڤە ب رێکا کورسێت
            سەردەمیانە دێ هێیە فێرکرن
          </Text>
          <View className="mt-4 space-y-4 mx-12">
            <TouchableOpacity
              onPress={goToSignUp}
              className="bg-indigo-800 items-center shadow-lg drop-shadow-lg mx-12 min-w-full px-4 rounded-md py-2"
            >
              <Text style={Fonts.rabar} className="text-white">
                دەستپێکرن
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={goToSignIn}
              className="bg-indigo-800 px-4 items-center mx-12 shadow-lg drop-shadow-lg  min-w-full rounded-md py-2"
            >
              <Text style={Fonts.rabar} className="text-white">
                چوونە ژوور
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
}

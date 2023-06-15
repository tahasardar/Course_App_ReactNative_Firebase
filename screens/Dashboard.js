import {
  View,
  Image,
  Text,
  TouchableOpacity,
  FlatList,
  Platform,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { useNavigation, useTheme } from "@react-navigation/native";
import { firebase } from "../Firebase";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native";
import Fonts from "../styles/Fonts";
import { AppContext } from "../context/AppContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { solveData } from "../functions/Function";
import MainListItem from "../components/MainListItem";
export default function Dashboard() {
  const nav = useNavigation();
  const { colors } = useTheme();
  const [level1, setLevel1] = useState([]);
  const { isDarkTheme, setIsDarkTheme } = useContext(AppContext);
  function setTheme() {
    nav.navigate("Size");
  }
  function Theme() {
    if (isDarkTheme) {
      setIsDarkTheme(false);
      AsyncStorage.setItem("theme", "no");
    } else {
      setIsDarkTheme(true);
      AsyncStorage.setItem("theme", "yes");
    }
    if (isDarkTheme) {
      setIsDarkTheme(false);
      AsyncStorage.setItem("theme", "no");
    } else {
      setIsDarkTheme(true);
      AsyncStorage.setItem("theme", "yes");
    }
  }
  useEffect(() => {
    function fetchEnglishLevels() {
      firebase
        .database()
        .ref("Courses/English/levels")
        .once("value")
        .then((data) => {
          if (data.exists()) {
            const item = data.val();
            if (item !== undefined) {
              setLevel1(solveData(item));
            }
          }
        })
        .catch((e) => {
          alert(e);
        })
        .finally((e) => {
          firebase.database().ref("Courses").off();
        });
    }
    fetchEnglishLevels();
  }, []);
  function signOut() {
    firebase
      .auth()
      .signOut()
      .then((e) => {
        AsyncStorage.setItem("islogin", "Home");
        nav.reset({
          index: 0,
          routes: [{ name: "Home" }],
        });
      });
  }

  return (
    <>
      <StatusBar style="auto" animated hideTransitionAnimation="slide" />
      <SafeAreaView className={`flex-1 ${Platform.OS == "android" && "mt-10"}`}>
        {/* topbar */}
        <View className="flex-row items-center justify-between mr-4">
          <TouchableOpacity onPress={Theme} className="flex-row items-center">
            <Image
              className="w-32 h-12"
              source={require("../assets/icourse.png")}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={setTheme}
            className="flex-row items-center space-x-3"
          >
            <Text
              style={[Fonts.rabar, { color: colors.text }]}
              className="text-[15px] capitalize mt-1"
            >
              ئینگلیزی
            </Text>
            <Image
              className="w-8 h-8 rounded-lg"
              source={require("../assets/en.png")}
            />
          </TouchableOpacity>
        </View>
        <FlatList
          data={level1}
          key={(item, index) => item.id}
          renderItem={({ item }) => <MainListItem secondData={item} />}
        />
      </SafeAreaView>
    </>
  );
}

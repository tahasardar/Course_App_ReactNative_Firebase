import {
  View,
  Image,
  Text,
  Button,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Platform,
} from "react-native";
import React, { useContext, useEffect, useLayoutEffect, useState } from "react";
import { useNavigation, useTheme } from "@react-navigation/native";
import { firebase } from "../Firebase";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native";
import Fonts from "../styles/Fonts";
import {
  Feather,
  Fontisto,
  MaterialIcons,
  AntDesign,
} from "@expo/vector-icons";
import { AppContext } from "../context/AppContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Title from "../components/Title";
import { fixlevelName, solveData } from "../functions/Function";
import MainListItem from "../components/MainListItem";
export default function Dashboard() {
  const nav = useNavigation();
  const [fname, setFname] = useState("");
  const { colors } = useTheme();
  const [level1, setLevel1] = useState([]);
  const { isDarkTheme, setIsDarkTheme } = useContext(AppContext);
  function setTheme() {
    setIsDarkTheme((c) => !c);
    AsyncStorage.setItem("theme", isDarkTheme ? "yes" : "no");
  }
  useEffect(() => {
    async function getlevel() {
      await firebase
        .database()
        .ref("Courses/English")
        .once("value")
        .then((data) => {
          const item = data.val();
          setLevel1(solveData(item));
        });
    }
    getlevel();
  }, []);
  useEffect(() => {
    function getUserInfo() {
      firebase.auth().onAuthStateChanged((user) => {
        if (user) {
          firebase
            .database()
            .ref("users")
            .child(user.uid)
            .once("value")
            .then((e) => {
              setFname(e.val().fname);
            });
        }
      });
    }
    getUserInfo();
  }, []);
  async function signOut() {
    await firebase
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
        <View className="flex-row items-center justify-between mx-4">
          <TouchableOpacity
            onPress={signOut}
            className="flex-row items-center space-x-3"
          >
            <Feather name="user" color={colors.placeholderColor} size={20} />
            <Text
              style={[Fonts.rabar, { color: colors.text }]}
              className="text-lg capitalize mt-1"
            >
              {fname}
            </Text>
          </TouchableOpacity>
          <View className="flex-row items-center">
            <TouchableOpacity onPress={setTheme}>
              <Fontisto
                size={20}
                color={colors.placeholderColor}
                name={isDarkTheme ? "day-sunny" : "night-clear"}
              />
            </TouchableOpacity>
            <Image
              className="w-32 h-12"
              source={require("../assets/icourse.png")}
            />
          </View>
        </View>
        <FlatList
          data={level1}
          key={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <MainListItem
              label={fixlevelName(item.id)}
              secondData={item}
            />
          )}
        />
      </SafeAreaView>
    </>
  );
}

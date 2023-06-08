import {
  View,
  Image,
  Text,
  Button,
  TouchableOpacity,
  ScrollView,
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
export default function Dashboard() {
  const nav = useNavigation();
  const [fname, setFname] = useState("");
  const { colors } = useTheme();
  const { isDarkTheme, setIsDarkTheme } = useContext(AppContext);
  function setTheme() {
    setIsDarkTheme((c) => !c);
    AsyncStorage.setItem("theme", isDarkTheme ? "yes" : "no");
  }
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
      <SafeAreaView className="flex-1">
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
              className="w-32 h-28"
              source={require("../assets/icourse.png")}
            />
          </View>
        </View>
        <View className='bg-gray-200 py-4 mx-1 rounded-md'>

        
        <Title text={"ئاستێ سەرەتایی"} />
        <View
          style={{ backgroundColor: colors.bottom }}
          className="flex-row shadow-2xl justify-between rounded-md m-4 p-4"
        >
          <View className="space-y-3  items-center">
            <Text
              className="text-lg"
              style={[Fonts.rabar, { color: colors.text }]}
            >
              A1
            </Text>
            <MaterialIcons
              name="chrome-reader-mode"
              size={25}
              color={colors.placeholderColor}
            />
          </View>
          <View className="mx-auto">
            <Text
              className="leading-7 ml-16"
              style={[Fonts.rabar, { color: colors.text }]}
            >
              د ڤی ئاستی دا دێ تشین گەلکێن سادە فیربی ژوان ژی پەیڤ و رستە و
              رێزمانیێ
            </Text>
          </View>
        </View>
        <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        >
          <TouchableOpacity onPress={()=>nav.navigate('Learn')} className={`mx-4 ${`bg-indigo-600`} w-[100px] rounded-full shadow-md h-[100px] items-center justify-center`}>
            <AntDesign name="staro" size={40} color={'white'} />
            
          </TouchableOpacity>
          <TouchableOpacity className={`mx-4 ${`bg-indigo-600`} w-[100px] rounded-full shadow-md h-[100px] items-center justify-center`}>
            <AntDesign name="staro" size={40} color={'white'} />
            
          </TouchableOpacity>
          <TouchableOpacity className={`mx-4 ${`bg-indigo-600`} w-[100px] rounded-full shadow-md h-[100px] items-center justify-center`}>
            <AntDesign name="staro" size={40} color={'white'} />
            
          </TouchableOpacity>
        </ScrollView>
        </View>
      </SafeAreaView>
    </>
  );
}

import { View, Image, Text, Button, TouchableOpacity } from "react-native";
import React,{useContext} from "react";
import { useNavigation, useTheme } from "@react-navigation/native";
import { firebase } from "../Firebase";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native";
import Fonts from "../styles/Fonts";
import { Feather,Fontisto } from "@expo/vector-icons";
import { AppContext } from "../context/AppContext";
export default function Dashboard() {
  const nav = useNavigation();
  firebase.auth().signOut();
  const {colors} = useTheme();
  const { isDarkTheme, setIsDarkTheme } = useContext(AppContext)
  return (
    <>
      <StatusBar style="auto" animated hideTransitionAnimation="slide" />
      <SafeAreaView className="flex-1">
        <View className="flex-row items-center justify-between mx-4">
          <TouchableOpacity className="flex-row items-center space-x-3">
            <Feather name="user" color={colors.placeholderColor}  size={20}/>
            <Text style={[Fonts.rabar,{color:colors.text}]} className="text-lg">
            طە سردار
            </Text>
          </TouchableOpacity>
          <View className='flex-row items-center'>
            <TouchableOpacity onPress={()=>setIsDarkTheme((c)=>!c)}>
              <Fontisto size={20} color={colors.placeholderColor} name={isDarkTheme?"day-sunny":"night-clear"}/>
            </TouchableOpacity>
          <Image
            className="w-32 h-28"
            source={require("../assets/icourse.png")}
            />
            </View>
        </View>
      </SafeAreaView>
    </>
  );
}

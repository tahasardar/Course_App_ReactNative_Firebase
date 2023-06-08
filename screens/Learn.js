import { View, Text, SafeAreaView, Platform, TouchableOpacity } from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { ProgressBar } from "react-native-paper";
export default function Learn() {
  return (
    <>
      <SafeAreaView className="flex-1">
        <View className={`
        mx-4 flex-row items-center
        ${Platform.OS==='android'?'mt-10':'mt-2'}`}>
          <ProgressBar
            visible={true}
            color="indigo"
            style={{ height: 14 }}
            className="rounded-lg  w-[92%] shadow-lg"
            progress={0.1}
          />
          
          <TouchableOpacity>
          <AntDesign name="close" size={20} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}

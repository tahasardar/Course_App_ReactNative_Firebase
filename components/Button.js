import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import React from "react";
import Fonts from "../styles/Fonts";

export default function Button({ name, aciton, visible }) {
  return (
    <TouchableOpacity
      onPress={aciton}
      className="bg-indigo-800 px-4 items-center mx-12 shadow-lg drop-shadow-lg  min-w-full rounded-md py-2"
    >
      <View className='flex-row space-x-4'>

      {visible && (
        <>
          <ActivityIndicator color={"white"} />
        </>
      )}

      <Text style={Fonts.rabar} className="text-white">
        {name}
      </Text>
      </View>
    </TouchableOpacity>
  );
}

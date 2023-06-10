import { View, Text } from "react-native";
import React from "react";
import { ProgressBar } from "react-native-paper";

export default function Progress({progress,data}) {
  return (
    <View className="mx-6">
      <ProgressBar
        color={
          progress > (data.length / 2) / (data.length*2) ? "green" : "indigo"
        }
        style={{ height: 14 }}
        className="rounded-lg  drop-shadow-2xl bg-gray-200 shadow-lg"
        progress={progress}
      />
    </View>
  );
}

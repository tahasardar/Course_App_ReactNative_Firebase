import { View, Text, Button } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import { firebase } from "../Firebase";
import { StatusBar } from "expo-status-bar";
export default function Dashboard() {
  const nav = useNavigation();
  return (
    <>
      <StatusBar  style="auto" animated hideTransitionAnimation="slide" />
      <View className="mt-10">
        <Button
          title="go"
          onPress={() => {
            firebase.auth().signOut();
            nav.reset({
              index: 0,
              routes: [{ name: "Home" }],
            });
          }}
        />
      </View>
    </>
  );
}

import {
  View,
  Text,
  SafeAreaView,
  Platform,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  Alert,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { ProgressBar } from "react-native-paper";
import { Scontext } from "../context/SelectContext";
import Fonts from "../styles/Fonts";
import { useNavigation, useRoute, useTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { solveData } from "../functions/Function";
import { firebase } from "../Firebase";
export default function Learn() {
  const route = useRoute();
  const { width, height } = Dimensions.get("window");
  const CTX = useContext(Scontext);
  const [takenNumber, setTakenNumber] = useState([]);
  const [lessons, setlessons] = useState(route.params.lessons);
  const [choosing, setChoosing] = useState(solveData(lessons.choosing));
  const nav = useNavigation();
  const [randomNum, setRandomNum] = useState(0);
  const [isTaken, setIsTaken] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const i = Math.trunc(Math.random() * choosing.length);
    if (!takenNumber.includes(choosing[i].id)) {
      setRandomNum(i);
      console.warn("change");
    } else {
      setIsTaken(!isTaken);
      return;
    }
    nav.addListener("blur", () => {
      CTX.setIds("");
    });
  }, [isTaken]);
  function Check() {
    let answers = solveData(choosing[randomNum].answer);
    for (i = 0; i < choosing[randomNum].answer.length; i++) {
      if (CTX.id == answers[i].id) {
        if (answers[i].iscorrect == true) {
          Alert.alert("well Done", "correct", [
            {
              text: "ok",
              onPress: () => {
                setTakenNumber((c) => [...c, choosing[randomNum].id]);
                alert(takenNumber.length);
                if (takenNumber.length == choosing.length) {
                  nav.goBack();
                } else {
                  CTX.setIds("");
                  setIsTaken(!isTaken);
                }
              },
            },
          ]);
        } else {
          alert("xalata");
          CTX.setIds("");
        }
      }
    }
  }
  const { colors } = useTheme();
  // alert();
  function handSelect(id) {
    if (CTX.id === id) {
      CTX.setIds("");
    } else {
      CTX.setIds(id);
    }
  }
  return (
    <>
      <StatusBar style="auto" animated hideTransitionAnimation="slide" />
      <FlatList
        // ListHeaderComponentStyle={{
        //   position:'absolute',
        //   top:40,
        // }}
        // ListFooterComponentStyle={{
        //   position:'absolute',
        //   bottom:15,
        //   width:'100%',
        // }}
        ListHeaderComponent={
          <View>
            <View className="mx-4">
              <ProgressBar
                visible={true}
                color="indigo"
                style={{ height: 14 }}
                className="rounded-lg  drop-shadow-2xl bg-gray-200 shadow-lg"
                progress={progress}
              />
            </View>
            <View className="mt-4 mx-4 space-y-4">
              <Text
                className="text-lg text-right"
                style={[Fonts.rabar, { color: colors.text }]}
              >
                {choosing[randomNum].title}
              </Text>
              <View className="flex-row justify-end items-center space-x-4">
                <Text
                  className="text-base text-right"
                  style={[Fonts.rabar, { color: colors.text }]}
                >
                  {choosing[randomNum].question}
                </Text>
                <MaterialCommunityIcons
                  color={colors.placeholderColor}
                  name="label"
                  size={20}
                />
              </View>
            </View>
          </View>
        }
        ListFooterComponent={
          <View className="items-center">
            <TouchableOpacity
              onPress={Check}
              className="bg-green-600  items-center h-10 justify-center w-[90%] rounded-lg"
            >
              <Text style={[Fonts.rabar]} className="text-white text-lg">
                پشت راستم
              </Text>
            </TouchableOpacity>
          </View>
        }
        contentContainerStyle={{
          justifyContent: "center",
          flex: 1,

          // backgroundColor:'red',
        }}
        data={solveData(choosing[randomNum].answer)}
        numColumns={2}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              width: Math.trunc(width / 2.5),
              height: Math.trunc(width / 1.8),
            }}
            onPress={() => handSelect(item.id)}
            className={`border-indigo-100  
              my-4 mx-auto border-[2px]
              rounded-md `}
          >
            <Image
              resizeMode="contain"
              className="w-full h-full"
              source={{
                uri: item.img,
              }}
            />
            {CTX.id === item.id && (
              <View className="absolute bottom-2 right-3">
                <Ionicons
                  color={"green"}
                  name="checkmark-done-sharp"
                  size={25}
                />
              </View>
            )}

            <View className="absolute bottom-1 left-3">
              <Text
                className="text-[16px]"
                style={[Fonts.rabar, { color: colors.text }]}
              >
                {item.an}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </>
  );
}

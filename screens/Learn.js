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
import { shuffleArray, solveData } from "../functions/Function";
import { firebase } from "../Firebase";
import Constants from "expo-constants";
import * as Speech from "expo-speech";
export default function Learn() {
  const route = useRoute();
  const { width, height } = Dimensions.get("screen");
  const CTX = useContext(Scontext);
  const [takenNumber, setTakenNumber] = useState([]);
  const [lessons, setlessons] = useState(route.params.lessons);
  const [choosing, setChoosing] = useState(solveData(lessons.choosing));
  const nav = useNavigation();
  const [randomNum, setRandomNum] = useState(0);
  const [isTaken, setIsTaken] = useState(false);
  const [progress, setProgress] = useState(0);
  const [answer, setAnswer] = useState();

  nav.addListener("blur", () => {
    CTX.setIds("");
    Speech.stop();
  });
  useEffect(() => {
    const i = Math.trunc(Math.random() * choosing.length);
    if (takenNumber.length === choosing.length) {
      Alert.alert("finshed", "", [{ text: "ok", onPress: () => nav.goBack() }]);
    } else {
      if (!takenNumber.includes(choosing[i].id)) {
        setRandomNum(i);
        setAnswer(shuffleArray(solveData(choosing[i].answer)));
      } else {
        setIsTaken(!isTaken);
        return;
      }
    }
  }, [isTaken]);

  function Check() {
    let answers = answer;
    for (i = 0; i < choosing[randomNum].answer.length; i++) {
      if (CTX.id == answers[i].id) {
        if (answers[i].iscorrect == true) {
          setProgress((c) => c + 1 / choosing.length);
          CTX.setIds("");
          Alert.alert("well Done", "correct", [
            {
              text: "ok",
              onPress: () => {
                setTakenNumber((c) => [...c, choosing[randomNum].id]);
                setIsTaken(!isTaken);
              },
            },
          ]);
        } else {
          alert("xalata");
          setIsTaken(!isTaken);
          CTX.setIds("");
        }
      }
    }
  }

  const { colors } = useTheme();
  function handSelect(id, text) {
    if (CTX.id === id) {
      CTX.setIds("");
    } else {
      CTX.setIds(id);
      Speech.getAvailableVoicesAsync().then;
      Speech.isSpeakingAsync()
        .then((e) => {
          Speech.speak(text);
        })
        .catch((e) => {
          Speech.stop();
        });
    }
  }

  return (
    <View
      style={{ marginTop: Constants.statusBarHeight * 1.2 }}
      className="flex-1 justify-between "
    >
      <StatusBar style="auto" animated hideTransitionAnimation="slide" />
      <View>
        <View className="mx-6">
          <ProgressBar
            visible={true}
            color={
              progress > choosing.length / 2 / choosing.length
                ? "green"
                : "indigo"
            }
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
      <View>
        <FlatList
          ListFooterComponentStyle={{ marginBottom: 10 }}
          data={answer}
          numColumns={2}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View className="mx-auto">
              <TouchableOpacity
                style={{
                  width: Math.trunc(width / 2.5),
                  height: Math.trunc(width / 1.8),
                }}
                onPress={() => handSelect(item.id, item.an)}
                className={`border-indigo-100  
              my-4 mx-auto border-[2px] 
              rounded-md items-center justify-center`}
              >
                <Image
                  resizeMode="contain"
                  className="w-24 h-24 m-4 "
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
                    className="text-[16px] capitalize"
                    style={[Fonts.rabar, { color: colors.text }]}
                  >
                    {item.an}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
      <View className="items-center mb-2.5">
        <TouchableOpacity
          onPress={Check}
          className="bg-green-600  items-center h-10 justify-center w-[90%] rounded-full"
        >
          <Text style={[Fonts.rabar]} className="text-white text-lg">
            پشت راستم
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

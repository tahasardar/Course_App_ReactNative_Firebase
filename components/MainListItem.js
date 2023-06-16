import { View, Text, FlatList, TouchableOpacity } from "react-native";
import React, { useContext, useEffect, useState } from "react";
import Fonts from "../styles/Fonts";
import Title from "./Title";
import { MaterialIcons, AntDesign, FontAwesome } from "@expo/vector-icons";
import {
  ChangeColor,
  CheckValue,
  fixlevelName,
  getProgress,
  setChoose,
  solveData,
} from "../functions/Function";
import { useNavigation, useTheme } from "@react-navigation/native";
import { firebase } from "../Firebase";
import CircularProgress from "react-native-circular-progress-indicator";
import { AppContext } from "../context/AppContext";
import { ProgressBar } from "react-native-paper";
import { channel } from "expo-updates";
export default function MainListItem({ secondData }) {
  const { colors } = useTheme();
  const nav = useNavigation();
  const [data, setData] = useState([]);
  const [userData, setUserData] = useState([]);
  const { isSetProgress } = useContext(AppContext);
  const [words, setWords] = useState([]);
  const [verbs, setVerbs] = useState([]);

  useEffect(() => {
    function getDataInsideLevels() {
      firebase
        .database()
        .ref("Courses/English/levels")
        .child(secondData.id)
        .once("value")
        .then((e) => {
          if (e.exists()) {
            setData(e.val());
          }
        })
        .finally((e) => {
          firebase.database().ref("Courses").off();
        });
    }
    function getUserDataForLevels() {
      firebase
        .database()
        .ref("users")
        .child(firebase.auth().currentUser.uid)
        .child("progress")
        .child(secondData.id)
        .once("value")
        .then((e) => {
          if (e.exists()) {
            setUserData(e.val());
          }
        })
        .catch((e) => {
          alert(e);
        })
        .finally((e) => {
          firebase.database().ref("user").off();
        });
    }

    getDataInsideLevels();
    getUserDataForLevels();
  }, [isSetProgress]);
  useEffect(() => {
    function gettingWords() {
      firebase
        .database()
        .ref("Courses/English/words")
        .once("value")
        .then((e) => {
          if (e.exists()) {
            setWords(solveData(e.val()));
          }
        })
        .catch((e) => {
          alert(e);
        })
        .finally((e) => {
          firebase.database().ref("Courses").off();
        });
    }
    function gettingVerbs() {
      firebase
        .database()
        .ref("Courses/English/verbs")
        .once("value")
        .then((e) => {
          if (e.exists()) {
            setVerbs(solveData(e.val()));
          }
        })
        .catch((e) => {
          alert(e);
        })
        .finally((e) => {
          firebase.database().ref("Courses").off();
        });
    }
    gettingVerbs();
    gettingWords();
  }, []);

  return (
    <View
      style={{ backgroundColor: colors.card }}
      className="py-4 mx-1 mt-1  rounded-md"
    >
      <View className="mt-4">
        <Title text={fixlevelName(secondData.id)} />
      </View>

      <FlatList
        data={solveData(data)}
        key={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View>
            <View
              style={{ backgroundColor: colors.secondCard }}
              className="shadow-2xl rounded-2xl mx-4 mt-4"
            >
              <View className="flex-row justify-between p-4 space-x-2">
                <View className="space-y-3 justify-center rounded-lg bg-indigo-600 px-2 items-center">
                  <Text
                    className="text-lg text-white mt-0.5"
                    style={[Fonts.rabar]}
                  >
                    {item.id}
                  </Text>
                </View>
                <TouchableOpacity>
                  <MaterialIcons
                    name="chrome-reader-mode"
                    size={25}
                    color={colors.placeholderColor}
                  />
                </TouchableOpacity>
              </View>
              <ProgressBar
                className="rounded-3xl m-2 drop-shadow-2xl bg-gray-200 shadow-lg"
                progress={item && getProgress(data, item.id, userData, index)}
                color="green"
                style={{ height: 12 }}
              />
            </View>
            {item.word && (
              <View>
                <View className="p-4 mx-10 flex-row justify-center items-center space-x-2 ">
                  <View
                    style={{
                      borderColor: colors.placeholderColor,
                    }}
                    className="border w-1/2"
                  />
                  <Text style={[Fonts.rabar, { color: colors.text }]}>
                    پەیڤ
                  </Text>
                  <View
                    style={{
                      borderColor: colors.placeholderColor,
                    }}
                    className="border w-1/2"
                  />
                </View>
                <FlatList
                  data={solveData(item.word)}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  renderItem={(items) => (
                    <View className="items-center mx-4 space-y-3">
                      <TouchableOpacity
                        onPress={() =>
                          nav.navigate("Learn", {
                            word: items.item,
                            mainData: data,
                            index: item.id,
                            level: secondData.id,
                            words: words,
                          })
                        }
                        className="relative justify-center items-center"
                      >
                        <CircularProgress
                          value={CheckValue(
                            item.id,
                            items.item.id,
                            userData,
                            (child = "word"),
                            items.index
                          )}
                          radius={50}
                          activeStrokeColor={
                            ChangeColor(
                              item.id,
                              items.item.id,
                              userData,
                              (child = "word")
                            ) === "gold"
                              ? "green"
                              : "gold"
                          }
                          duration={1000}
                          progressValueColor={"#ecf0f1"}
                          maxValue={5}
                          showProgressValue={false}
                          circleBackgroundColor={ChangeColor(
                            item.id,
                            items.item.id,
                            userData,
                            (child = "word")
                          )}
                        />
                        <View className="absolute inset-0 flex items-center justify-center">
                          {ChangeColor(
                            item.id,
                            items.item.id,
                            userData,
                            (child = "word")
                          ) === "gold" ? (
                            <FontAwesome
                              name="check"
                              size={60}
                              color={"white"}
                            />
                          ) : (
                            <AntDesign name="staro" size={50} color={"white"} />
                          )}
                        </View>
                      </TouchableOpacity>
                      <View>
                        <Text style={[Fonts.rabar, { color: colors.text }]}>
                          {CheckValue(
                            item.id,
                            items.item.id,
                            userData,
                            (child = "word")
                          )}
                          /5
                        </Text>
                      </View>
                    </View>
                  )}
                />
              </View>
            )}
            {item.verb && (
              <View>
                <View className="p-4 mx-10 flex-row justify-center items-center space-x-2 ">
                  <View
                    style={{
                      borderColor: colors.placeholderColor,
                    }}
                    className="border w-1/2"
                  />
                  <Text style={[Fonts.rabar, { color: colors.text }]}>کار</Text>
                  <View
                    style={{
                      borderColor: colors.placeholderColor,
                    }}
                    className="border w-1/2"
                  />
                </View>
                <FlatList
                  data={solveData(item.verb)}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  renderItem={(verbitems) => (
                    <View className="items-center mx-4 space-y-3">
                      <TouchableOpacity
                        onPress={() =>
                          nav.navigate("Verb", {
                            verb: verbitems.item,
                            mainData: data,
                            index: item.id,
                            level: secondData.id,
                            verbs: verbs,
                          })
                        }
                        className="relative justify-center items-center"
                      >
                        <CircularProgress
                          value={CheckValue(
                            item.id,
                            verbitems.item.id,
                            userData,
                            (child = "verb"),
                            verbitems.index
                          )}
                          radius={50}
                          activeStrokeColor={
                            ChangeColor(
                              item.id,
                              verbitems.item.id,
                              userData,
                              (child = "verb")
                            ) === "gold"
                              ? "green"
                              : "gold"
                          }
                          duration={1000}
                          progressValueColor={"#ecf0f1"}
                          maxValue={5}
                          showProgressValue={false}
                          circleBackgroundColor={ChangeColor(
                            item.id,
                            verbitems.item.id,
                            userData,
                            (child = "verb")
                          )}
                        />
                        <View className="absolute inset-0 flex items-center justify-center">
                          {ChangeColor(
                            item.id,
                            verbitems.item.id,
                            userData,
                            (child = "verb")
                          ) === "gold" ? (
                            <FontAwesome
                              name="check"
                              size={60}
                              color={"white"}
                            />
                          ) : (
                            <AntDesign name="staro" size={50} color={"white"} />
                          )}
                        </View>
                      </TouchableOpacity>
                      <View>
                        <Text style={[Fonts.rabar, { color: colors.text }]}>
                          {CheckValue(
                            item.id,
                            verbitems.item.id,
                            userData,
                            (child = "verb")
                          )}
                          /5
                        </Text>
                      </View>
                    </View>
                  )}
                />
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
}

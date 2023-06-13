import {
  Animated,
  View,
  Text,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
} from "react-native";
import React, { useContext, useEffect, useState, useRef } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { Scontext } from "../context/SelectContext";
import Fonts from "../styles/Fonts";
import { useNavigation, useRoute, useTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import {
  Check,
  getLimitedChoose,
  handSelect,
  OnShowModal,
  randomChoose,
  setChoose,
  solveData,
  Speak,
  SubmitWriting,
} from "../functions/Function";
import Constants from "expo-constants";
import * as Speech from "expo-speech";
import Progress from "../components/Progress";
import TitleandQuestion from "../components/TitleandQuestion";
import MultiChooseItem from "../components/MultiChooseItem";
import ButtonCheck from "../components/ButtonCheck";
import LinearMultiChoose from "../components/LinearMultiChoose";
import ResultModal from "../components/ResultModal";
import { firebase } from "../Firebase";
import { Platform } from "react-native";
import { AppContext } from "../context/AppContext";
import { ThemedButton } from "react-native-really-awesome-button";
import ReactNativeModal from "react-native-modal";
import { ActivityIndicator } from "react-native-paper";
import { TouchableOpacity } from "react-native";
export default function Learn() {
  const keyboardBehavior = Platform.OS === "ios" ? "padding" : "height";
  const route = useRoute();
  const nav = useNavigation();
  const CTX = useContext(Scontext);
  const { colors } = useTheme();
  const [takenNumber, setTakenNumber] = useState([]);
  const [isLoad, setIsLoad] = useState(false);
  const [randomNum, setRandomNum] = useState(0);
  const [isTaken, setIsTaken] = useState(false);
  const [progress, setProgress] = useState(0);
  const [translation, setTranslation] = useState("");
  const [isCheck, setisCheck] = useState(false);
  const [isGet, setIsGet] = useState(false);
  const [iscorrect, setIscorrect] = useState(false);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const choosing = solveData(route.params.word.wordChoose);
  const [LearnType, setLearnType] = useState("MchooseWithImg");
  const { isSetProgress, setIsSetProgress } = useContext(AppContext);
  const [answer, setAnswer] = useState([]);

  useEffect(() => {
    if (takenNumber.length === choosing.length) {
      firebase
        .database()
        .ref("users")
        .child(firebase.auth().currentUser.uid)
        .child("progress")
        .child(route.params.level)
        .child(route.params.index)
        .child("word")
        .child(route.params.word.id)
        .once("value")
        .then((e) => {
          if (e.exists()) {
            if (e.val().value !== 5) {
              if (e.val().value + 1 == 5) {
                firebase
                  .database()
                  .ref("users")
                  .child(firebase.auth().currentUser.uid)
                  .child("progress")
                  .child(route.params.level)
                  .child(route.params.index)
                  .child("word")
                  .child(route.params.word.id)
                  .update({
                    isComplete: true,
                    value: e.val().value + 1,
                  })
                  .then((e) => {
                    setIsSetProgress(!isSetProgress);
                  })
                  .finally(() => {
                    firebase.database().ref("user").off();
                  });
              } else {
                firebase
                  .database()
                  .ref("users")
                  .child(firebase.auth().currentUser.uid)
                  .child("progress")
                  .child(route.params.level)
                  .child(route.params.index)
                  .child("word")
                  .child(route.params.word.id)
                  .update({
                    value: e.val().value + 1,
                    isComplete: false,
                  })
                  .then((e) => {
                    setIsSetProgress(!isSetProgress);
                  })
                  .finally(() => {
                    firebase.database().ref("user").off();
                  });
              }
            }
          } else {
            firebase
              .database()
              .ref("users")
              .child(firebase.auth().currentUser.uid)
              .child("progress")
              .child(route.params.level)
              .child(route.params.index)
              .child("word")
              .child(route.params.word.id)
              .update({
                value: 1,
              })
              .then((e) => {
                setIsSetProgress(!isSetProgress);
              })
              .finally(() => {
                firebase.database().ref("user").off();
              });
          }
        })
        .finally(() => {
          firebase.database().ref("user").off();
        });
    }
  }, [isTaken]);

  const Submit = () =>
    SubmitWriting(
      translation,
      choosing,
      randomNum,
      setTakenNumber,
      setisCheck,
      setIscorrect,
      correctAnswer,
      setProgress,
      LearnType,
      answer
    );
  const ShowResult = () =>
    OnShowModal(
      setIsTaken,
      isTaken,
      isGet,
      CTX,
      setTranslation,
      setisCheck,
      setIsGet,
      slideOut
    );
  const _Check = () =>
    Check(
      answer,
      choosing,
      randomNum,
      CTX,
      setTakenNumber,
      setisCheck,
      setIscorrect,
      setProgress
    );
  nav.addListener("blur", () => {
    CTX.setIds("");
    Speech.stop();
  });

  useEffect(() => {
    randomChoose(
      choosing,
      takenNumber,
      setIsTaken,
      setRandomNum,
      isTaken,
      setIsGet,
      setCorrectAnswer,
      answer,
      setLearnType,
      slideIn,
      nav
    );
    setAnswer(
      getLimitedChoose(
        setChoose(route.params.words, choosing[randomNum].levelID),
        4,
        choosing[randomNum].question
      )
    );
  }, [isTaken]);
  const slideAnim = useRef(new Animated.Value(0)).current;

  const slideIn = () => {
    Animated.timing(slideAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const slideOut = () => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };
  return (
    <>
      <StatusBar style="auto" animated hideTransitionAnimation="slide" />
      <Animated.View
        className="flex-1"
        style={{
          transform: [
            {
              translateX: slideAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [400, 0],
              }),
            },
          ],
        }}
      >
        <KeyboardAvoidingView
          behavior={keyboardBehavior}
          style={{ marginTop: Constants.statusBarHeight * 1.2 }}
          className="flex-1 justify-between"
        >
          <View>
            <Progress progress={progress} data={choosing} />
            {/* replace screen */}

            {LearnType !== "Listening" && (
              <TitleandQuestion
                answer={correctAnswer}
                question={choosing[randomNum].question}
                title={
                  LearnType === "Typing"
                    ? "وەرگێرانا ڤێ پەیڤێ"
                    : "یا دروست بهەلبژێرە"
                }
              />
            )}

            {LearnType === "Listening" && (
              <View>
                <Text
                  className="text-lg text-right m-6"
                  style={[Fonts.rabar, { color: colors.text }]}
                >
                  گوهداربە و بنڤیسە
                </Text>
                <View className="justify-center m-4 space-x-4 items-center flex-row">
                  <ThemedButton
                    progressLoadingTime={false}
                    height={100}
                    width={100}
                    progress={false}
                    name={"rick"}
                    type="messenger"
                    onPress={() => Speak(choosing[randomNum].question)}
                  >
                    <FontAwesome name="volume-up" size={40} color={"white"} />
                  </ThemedButton>
                  <ThemedButton
                    progressLoadingTime={false}
                    height={80}
                    width={80}
                    progress={false}
                    name={"rick"}
                    type="messenger"
                    onPress={() => {
                      Speech.speak(choosing[randomNum].question, {
                        rate: 0.1,
                      });
                    }}
                  >
                    <FontAwesome name="volume-down" size={40} color={"white"} />
                  </ThemedButton>
                </View>
              </View>
            )}
            {(LearnType === "Typing" || LearnType === "Listening") && (
              <TextInput
                blurOnSubmit
                returnKeyType="done"
                onSubmitEditing={Submit}
                multiline
                textAlignVertical="top"
                focusable={false}
                value={translation}
                ho
                placeholderTextColor={colors.placeholderColor}
                onChangeText={(e) => setTranslation(e)}
                disableFullscreenUI
                style={[
                  Fonts.rabar,
                  { color: colors.text, backgroundColor: colors.card },
                ]}
                className="border  border-gray-300 mx-4
              h-min t text-start p-4 mt-4 bg-gray-100 text-lg rounded-lg"
                placeholder={
                  choosing[randomNum].questionType === "en" &&
                  LearnType !== "Listening"
                    ? "ب کوردی بنڤیسە"
                    : "ب ئینگلیزی بنڤیسە"
                }
              />
            )}
          </View>
          {LearnType === "MchooseWithOutImg" && (
            <View>
              <FlatList
                data={answer}
                numColumns={1}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <LinearMultiChoose
                    CTX={CTX}
                    questionType={choosing[randomNum].questionType}
                    action={() =>
                      handSelect(
                        item.id,
                        choosing[randomNum].questionType === "en"
                          ? ""
                          : item.en,
                        CTX
                      )
                    }
                    item={item}
                  />
                )}
              />
            </View>
          )}
          {LearnType === "MchooseWithImg" && (
            <View>
              <FlatList
                data={answer}
                numColumns={2}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <MultiChooseItem
                    questionType={choosing[randomNum].questionType}
                    action={() =>
                      handSelect(
                        item.id,
                        choosing[randomNum].questionType === "en"
                          ? ""
                          : item.en,
                        CTX
                      )
                    }
                    item={item}
                  />
                )}
              />
            </View>
          )}
          <ButtonCheck
            trans={translation}
            isCheck={isCheck}
            Check={
              LearnType === "Typing" || LearnType === "Listening"
                ? Submit
                : _Check
            }
          />
          <ResultModal
            visible={isCheck}
            correctAnswer={correctAnswer}
            action={ShowResult}
            isCorrect={iscorrect}
          />
          <ReactNativeModal
            isVisible={!isGet}
            renderToHardwareTextureAndroid
            removeClippedSubviews
            backdropOpacity={0}
            animationOut={"fadeOut"}
            animationIn={"fadeIn"}
            children={
              <View>
                <ActivityIndicator color="indigo" size={50} />
              </View>
            }
          />
        </KeyboardAvoidingView>
      </Animated.View>
    </>
  );
}

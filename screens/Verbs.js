import {
    View,
    Text,
    FlatList,
    TextInput,
    KeyboardAvoidingView,
    Animated,
  } from "react-native";
  import React, { useContext, useRef, useEffect, useState } from "react";
  import { FontAwesome } from "@expo/vector-icons";
  import { Scontext } from "../context/SelectContext";
  import Fonts from "../styles/Fonts";
  import { useNavigation, useRoute, useTheme } from "@react-navigation/native";
  import { StatusBar } from "expo-status-bar";
  import {
    Check,
    handSelect,
    OnShowModal,
    randomChoose,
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
  import { Platform } from "react-native";
  import { AppContext } from "../context/AppContext";
  import { ThemedButton } from "react-native-really-awesome-button";
  import ReactNativeModal from "react-native-modal";
  import { ActivityIndicator } from "react-native-paper";
  export default function Verbs() {
    const keyboardBehavior = Platform.OS === "ios" ? "padding" : "height";
    const route = useRoute();
    const nav = useNavigation();
    const CTX = useContext(Scontext);
    const { colors } = useTheme();
    const [takenNumber, setTakenNumber] = useState([]);
    const [randomNum, setRandomNum] = useState(0);
    const [isTaken, setIsTaken] = useState(false);
    const [progress, setProgress] = useState(0);
    const [translation, setTranslation] = useState("");
    const [isCheck, setisCheck] = useState(false);
    const [isGet, setIsGet] = useState(false);
    const [iscorrect, setIscorrect] = useState(false);
    const [correctAnswer, setCorrectAnswer] = useState("");
    const choosing = solveData(route.params.word.verbChoose);
    const [LearnType, setLearnType] = useState("");
    const { isSetProgress, setIsSetProgress } = useContext(AppContext);
    const [answer, setAnswer] = useState([]);
  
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
        setAnswer,
        route.params.verbs,
        isGet
      );
      animateContent();
    }, [isTaken]);
    const Submit = () =>
      SubmitWriting(
        translation,
        choosing,
        randomNum,
        setisCheck,
        setIscorrect,
        correctAnswer,
        setProgress,
        LearnType,
        answer,
        setTakenNumber
      );
    const ShowResult = () =>
      OnShowModal(
        setIsTaken,
        isTaken,
        CTX,
        setTranslation,
        setisCheck,
        takenNumber,
        choosing,
        nav,
        route.params.level,
        route.params.index,
        route.params.word.id,
        isSetProgress,
        setIsSetProgress,
        setIsGet,
        animateContent2
      );
    const _Check = () =>
      Check(
        answer,
        choosing,
        randomNum,
        CTX,
        setisCheck,
        setIscorrect,
        setProgress,
        setTakenNumber
      );
    nav.addListener("blur", () => {
      CTX.setIds("");
      Speech.stop();
    });
  
    const slideAnimation = useRef(new Animated.Value(0)).current;
    const animateContent = () => {
      Animated.timing(slideAnimation, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    };
    const animateContent2 = () => {
      Animated.timing(slideAnimation, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    };
    return (
      <>
        <StatusBar style="auto" animated hideTransitionAnimation="slide" />
        <Animated.View
          style={[
            {
              transform: [
                {
                  translateX: slideAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [500, 0], // Adjust the translation distance as needed
                  }),
                },
              ],
            },
          ]}
          className="flex-1 justify-between"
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
                  // textAlignVertical="top"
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
                  className={`border border-gray-300 mx-4
                h-min  p-4 mt-6 bg-gray-100 
                text-lg rounded-2xl ${
                  choosing[randomNum].questionType === "en" 
                  && LearnType!=='Listening'
                    ? "text-right"
                    : "text-left"
                }`}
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
  
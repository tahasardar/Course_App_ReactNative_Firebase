import {
  View,
  KeyboardAvoidingView,
  Animated,
} from "react-native";
import React, { useContext, useRef, useEffect, useState } from "react";
import { Scontext } from "../context/SelectContext";
import { useNavigation, useRoute, useTheme } from "@react-navigation/native";
import {
  Check,
  handSelect,
  OnShowModal,
  randomChoose,
  solveData,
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
import ReactNativeModal from "react-native-modal";
import { ActivityIndicator } from "react-native-paper";
import CustomStatuebar from "../components/CustomStatuebar";
import Listening from "../components/Listening";
import TextSubmitInput from "../components/TextSubmitInput";
import MultiChoose from "../components/MultiChoose";
export default function Word() {
  const child = "word";
  const route = useRoute();
  const nav = useNavigation();
  const Context = useContext(Scontext);
  const slideAnimation = useRef(new Animated.Value(0)).current;
  const keyboardBehavior = Platform.OS === "ios" ? "padding" : "height";
  const [takenNumber, setTakenNumber] = useState([]);
  const [randomNum, setRandomNum] = useState(0);
  const [isTaken, setIsTaken] = useState(false);
  const [progress, setProgress] = useState(0);
  const [translation, setTranslation] = useState("");
  const [isCheck, setisCheck] = useState(false);
  const [isGet, setIsGet] = useState(false);
  const [iscorrect, setIscorrect] = useState(false);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const ArrayData = solveData(route.params.word.wordChoose);
  const [LearnType, setLearnType] = useState("");
  const { isSetProgress, setIsSetProgress } = useContext(AppContext);
  const [answer, setAnswer] = useState([]);

  useEffect(() => {
    randomChoose(
      ArrayData,
      takenNumber,
      setIsTaken,
      setRandomNum,
      isTaken,
      setIsGet,
      setCorrectAnswer,
      answer,
      setLearnType,
      setAnswer,
      route.params.words
    );
    StartAnimated();
  }, [isTaken]);
  const Submit = () =>
    SubmitWriting(
      translation,
      ArrayData,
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
      Context,
      setTranslation,
      setisCheck,
      takenNumber,
      ArrayData,
      nav,
      route.params.level,
      route.params.index,
      route.params.word.id,
      isSetProgress,
      setIsSetProgress,
      setIsGet,
      StopAnimated,
      child
    );
  const _Check = () =>
    Check(
      answer,
      ArrayData,
      randomNum,
      Context,
      setisCheck,
      setIscorrect,
      setProgress,
      setTakenNumber
    );
  nav.addListener("blur", () => {
    Context.setIds("");
    Speech.stop();
  });
  const StartAnimated = () => {
    Animated.timing(slideAnimation, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };
  const StopAnimated = () => {
    Animated.timing(slideAnimation, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };
  return (
    <>
      <CustomStatuebar />
      <Animated.View
        style={[
          {
            transform: [
              {
                translateX: slideAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [500, 0],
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
            <Progress progress={progress} data={ArrayData} />
            {LearnType !== "Listening" && (
              <TitleandQuestion
                answer={correctAnswer}
                question={ArrayData[randomNum].question}
                title={
                  LearnType === "Typing"
                    ? "وەرگێرانا ڤێ پەیڤێ"
                    : "یا دروست بهەلبژێرە"
                }
              />
            )}
            {LearnType === "Listening" && (
              <Listening ArrayData={ArrayData} randomNum={randomNum} />
            )}
            {(LearnType === "Typing" || LearnType === "Listening") && (
              <TextSubmitInput
                ArrayData={ArrayData}
                LearnType={LearnType}
                action={Submit}
                translation={translation}
                randomNum={randomNum}
                onChangeText={(e) => setTranslation(e)}
              />
            )}
          </View>
          {LearnType === "MchooseWithOutImg" && (
            <MultiChoose
              data={answer}
              numColumns={1}
              renderItem={({ item }) => (
                <LinearMultiChoose
                  Context={Context}
                  questionType={ArrayData[randomNum].questionType}
                  action={() =>
                    handSelect(
                      item.id,
                      ArrayData[randomNum].questionType === "en" ? "" : item.en,
                      Context
                    )
                  }
                  item={item}
                />
              )}
            />
          )}
          {LearnType === "MchooseWithImg" && (
            <MultiChoose
              numColumns={2}
              data={answer}
              renderItem={({ item }) => (
                <MultiChooseItem
                  questionType={ArrayData[randomNum].questionType}
                  action={() =>
                    handSelect(
                      item.id,
                      ArrayData[randomNum].questionType === "en" ? "" : item.en,
                      Context
                    )
                  }
                  item={item}
                />
              )}
            />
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

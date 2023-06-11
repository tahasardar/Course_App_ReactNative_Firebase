import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  Alert,
  BackHandler,
  TextInput,
  Keyboard,
  KeyboardAvoidingView,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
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
import { useLayoutEffect } from "react";
import { Platform } from "react-native";
export default function Learn() {
  const keyboardBehavior = Platform.OS === "ios" ? "padding" : "height";
  const route = useRoute();
  const nav = useNavigation();
  const CTX = useContext(Scontext);
  const choosing = solveData(route.params.lessons.choosing);
  const [takenNumber, setTakenNumber] = useState([]);
  const [randomNum, setRandomNum] = useState(0);
  const [isTaken, setIsTaken] = useState(false);
  const [progress, setProgress] = useState(0);
  const [answer, setAnswer] = useState([]);
  const [translation, setTranslation] = useState("");
  const [isCheck, setisCheck] = useState(false);
  const [isGet, setIsGet] = useState(false);
  const [iscorrect, setIscorrect] = useState(false);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [LearnType, setLearnType] = useState("MchooseWithImg");

  nav.addListener("blur", () => {
    CTX.setIds("");
    Speech.stop();
  });
  const { colors } = useTheme();

  useEffect(() => {
    randomChoose(
      choosing,
      takenNumber,
      setIsTaken,
      nav,
      setRandomNum,
      setAnswer,
      isTaken,
      setIsGet,
      setCorrectAnswer
    );
  }, [isTaken]);

  useEffect(() => {
    const backAction = () => {
      if (progress > 0) {
        Alert.alert(
          "Confirming",
          "Are you sure to exit all progress will be lost",
          [{ text: "Yes", onPress: () => nav.goBack() }, { text: "No" }]
        );
      } else {
        nav.goBack();
      }
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, [nav.addListener, progress]);

  return (
    <KeyboardAvoidingView
      behavior={keyboardBehavior}
      style={{ marginTop: Constants.statusBarHeight * 1.2 }}
      className="flex-1 justify-between "
    >
      <StatusBar style="auto" animated hideTransitionAnimation="slide" />
      <View>
        <Progress progress={progress} data={choosing} />
        {/* replace screen */}
        <TitleandQuestion
          answer={correctAnswer}
          question={choosing[randomNum].question}
          title={
            LearnType === "Typing" ? "وەرگێران" : choosing[randomNum].title
          }
        />
        {LearnType === "Typing" && (
          <TextInput
            blurOnSubmit
            returnKeyType="next"
            onSubmitEditing={() => Keyboard.dismiss()}
            multiline
            value={translation}
            placeholderTextColor={colors.placeholderColor}
            onChangeText={(e) => setTranslation(e)}
            disableFullscreenUI
            style={[
              Fonts.rabar,
              { color: colors.text, backgroundColor: colors.card },
            ]}
            className="border  border-gray-300 mx-4
          h-max text-start p-4 mt-4 bg-gray-100 text-lg rounded-lg"
            placeholder="ب ئینگلیزی بنڤیسە"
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
                action={() => handSelect(item.id, item.an, CTX)}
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
                action={() => handSelect(item.id, item.an, CTX)}
                item={item}
              />
            )}
          />
        </View>
      )}
      <ButtonCheck
        trans={translation}
        isCheck={isCheck}
        Check={() =>
          LearnType === "Typing"
            ? SubmitWriting(
                translation,
                choosing,
                randomNum,
                answer,
                setTakenNumber,
                setisCheck,
                setIscorrect
              )
            : Check(
                answer,
                choosing,
                randomNum,
                CTX,
                setTakenNumber,
                setisCheck,
                setIscorrect
              )
        }
      />
      <ResultModal
        visible={isCheck}
        correctAnswer={correctAnswer}
        action={() =>
          OnShowModal(
            setIsTaken,
            isTaken,
            isGet,
            CTX,
            setTranslation,
            setisCheck,
            setLearnType,
            iscorrect,
            setProgress,
            choosing,
            takenNumber
          )
        }
        isCorrect={iscorrect}
      />
    </KeyboardAvoidingView>
  );
}

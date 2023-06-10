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
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { ProgressBar } from "react-native-paper";
import { Scontext } from "../context/SelectContext";
import Fonts from "../styles/Fonts";
import { useNavigation, useRoute } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import {
  Check,
  handSelect,
  playSoundCorrect,
  playSoundWrong,
  randomChoose,
  removeSymbolsAndDots,
  solveData,
} from "../functions/Function";
import Constants from "expo-constants";
import * as Speech from "expo-speech";
import Progress from "../components/Progress";
import TitleandQuestion from "../components/TitleandQuestion";
import MultiChooseItem from "../components/MultiChooseItem";
import ButtonCheck from "../components/ButtonCheck";
export default function Learn() {
  const route = useRoute();
  const CTX = useContext(Scontext);
  const [takenNumber, setTakenNumber] = useState([]);
  const [lessons, setlessons] = useState(route.params.lessons);
  const [choosing, setChoosing] = useState(solveData(lessons.choosing));
  const nav = useNavigation();
  const [randomNum, setRandomNum] = useState(0);
  const [isTaken, setIsTaken] = useState(false);
  const [progress, setProgress] = useState(0);
  const [answer, setAnswer] = useState();
  const [translation, setTranslation] = useState("");
  const [isWriting, setisWriting] = useState(false);
  nav.addListener("blur", () => {
    CTX.setIds("");
    Speech.stop();
  });

  useEffect(() => {
    randomChoose(
      choosing,
      takenNumber,
      setIsTaken,
      null,
      setRandomNum,
      setAnswer,
      isTaken,
      setisWriting,
      setTakenNumber,
      isWriting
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

  function submit(e) {
    if (e) {
      for (i = 0; i < choosing[randomNum].answer.length; i++) {
        if (answer[i].iscorrect) {
          if (answer[i].an.toLowerCase() === removeSymbolsAndDots(e)) {
            alert("correct");
            playSoundCorrect();
            setProgress((c) => c + 1 / (choosing.length * 2));
            setTakenNumber((c) => [...c, choosing[randomNum].id]);
            setIsTaken(!isTaken);
            setTranslation("");
          } else {
            playSoundWrong();
            alert("wrong");
            setIsTaken(!isTaken);
            setTranslation("");
          }
        }
      }
    }
  }
  return (
    <View
      style={{ marginTop: Constants.statusBarHeight * 1.2 }}
      className="flex-1 justify-between "
    >
      <StatusBar style="auto" animated hideTransitionAnimation="slide" />
      <View>
        <Progress progress={progress} data={choosing} />
        {/* replace screen */}
        <TitleandQuestion
          question={choosing[randomNum].question}
          title={"وەرگێران"}
        />
        {isWriting && (
          <TextInput
            blurOnSubmit
            returnKeyType="next"
            onSubmitEditing={() => Keyboard.dismiss()}
            multiline
            value={translation}
            onChangeText={(e) => setTranslation(e)}
            disableFullscreenUI
            style={[Fonts.rabar]}
            className="border border-gray-300 mx-4
          h-max text-start p-4 mt-4 bg-gray-100 text-lg rounded-lg"
            placeholder="ب ئینگلیزی بنڤیسە"
          />
        )}
      </View>
      {!isWriting && (
        <View>
          <FlatList
            ListFooterComponentStyle={{ marginBottom: 10 }}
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
        Check={() =>
          isWriting
            ? submit(translation.trim())
            : Check(
                answer,
                choosing,
                randomNum,
                CTX,
                setProgress,
                setTakenNumber,
                setIsTaken,
                isTaken,
                takenNumber
              )
        }
      />
    </View>
  );
}

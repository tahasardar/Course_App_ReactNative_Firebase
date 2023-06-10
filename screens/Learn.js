import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  Alert,
  BackHandler,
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
  randomChoose,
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
      isTaken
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
          title={choosing[randomNum].title}
        />
      </View>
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
      <ButtonCheck
        Check={() =>
          Check(
            answer,
            choosing,
            randomNum,
            CTX,
            setProgress,
            setTakenNumber,
            setIsTaken,
            isTaken
          )
        }
      />
    </View>
  );
}

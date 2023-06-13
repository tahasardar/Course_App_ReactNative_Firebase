import { View, Text } from "react-native";
import React from "react";
import { TextInput } from "react-native";
import { useState } from "react";
import { Button } from "react-native";
import { firebase } from "../Firebase";
import { Checkbox, Switch } from "react-native-paper";
export default function MeasureViewSize() {
  const [en, seten] = useState("");
  const [ku, setKu] = useState("");
  const [img, setImg] = useState("");
  const [levelID, setlevelID] = useState("");
  const [enchecked, setEnchecked] = useState(false);
  const [kuchecked, setKuchecked] = useState(false);
  function push() {
    if (enchecked || kuchecked) {
      const obj = {
        en: en.toLowerCase(),
        ku: ku.toLowerCase(),
        levelID: "level" + levelID,
        img: img.replace(" ", ""),
      };
      const obj2 = {
        question: enchecked ? en.toLowerCase() : ku.toLocaleLowerCase(),
        questionType: enchecked ? "en" : "ku",
        levelID: "level" + levelID,
      };
      firebase
        .database()
        .ref("Courses/English/words")
        .push(obj)
        .then((e) => {
          setlevelID("");
          setImg("");
          setKu("");
          seten("");
        })
        .catch((e) => {
          alert(e);
        })
        .finally((e) => {
          firebase.database().ref("Courses").off();
        });
      firebase
        .database()
        .ref("Courses/English/levels")
        .child("level" + levelID)
        .child("A1")
        .child("word")
        .child("1")
        .child("wordChoose")
        .push(obj2)
        .then((e) => {
          setlevelID("");
          setImg("");
          setKu("");
          seten("");
        })
        .catch((e) => {
          alert(e);
        })
        .finally((e) => {
          firebase.database().ref("Courses").off();
        });
    } else {
      alert("select switch");
    }
  }
  return (
    <View className="flex-1 items-center m-10">
      <View className="space-y-4 w-full">
        <TextInput
          value={en}
          className="border w-full p-4 rounded-lg"
          onChangeText={(e) => seten(e)}
          placeholder="en"
        />
        <TextInput
          value={ku}
          className="border w-full p-4 rounded-lg"
          onChangeText={(e) => setKu(e)}
          placeholder="ku"
        />
        <TextInput
          value={img}
          className="border w-full p-4 rounded-lg"
          onChangeText={(e) => setImg(e)}
          placeholder="img"
        />
        <TextInput
          value={levelID}
          className="border w-full p-4 rounded-lg"
          onChangeText={(e) => setlevelID(e)}
          placeholder="levelID"
        />
      </View>
      <View className="m-4">
        <View className="space-y-4">
          <View className="flex-row space-x-6 items-center">
            <Text className="text-lg">en</Text>
            <Switch
              onChange={() => {
                if (kuchecked) {
                  setEnchecked(false);
                } else {
                  setEnchecked(!enchecked);
                }
              }}
              value={enchecked}
            />
          </View>
          <View className="flex-row space-x-6 items-center">
            <Text className="text-lg">ku</Text>
            <Switch
              onChange={() => {
                if (enchecked) {
                  setKuchecked(false);
                } else {
                  setKuchecked(!kuchecked);
                }
              }}
              value={kuchecked}
            />
          </View>
          <Button
            title="ADD"
            disabled={!ku || !en || !levelID || !img}
            onPress={() => push()}
          />
        </View>
      </View>
    </View>
  );
}

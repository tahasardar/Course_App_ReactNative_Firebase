import { View, Text, TouchableOpacity, FlatList } from "react-native";
import React, { useEffect, useState } from "react";
import Fonts from "../styles/Fonts";
import Title from "./Title";
import { MaterialIcons, AntDesign } from "@expo/vector-icons";
import { solveData } from "../functions/Function";
import { useNavigation, useTheme } from "@react-navigation/native";
import { firebase } from "../Firebase";
export default function MainListItem({ label, secondData, lessonAction }) {
  const { colors } = useTheme();
  const nav = useNavigation();
  const [data, setData] = useState([]);
  useEffect(() => {
    firebase
      .database()
      .ref("Courses/English")
      .child(secondData.id)
      .once("value")
      .then((e) => {
        setData(e.val());
      })
      .finally((e) => {
        firebase.database().ref("Courses/English").off();
      });
  }, []);

  return (
    <View
      style={{ backgroundColor: colors.card }}
      className=" py-4 mx-1 mt-2  rounded-md"
    >
      <Title text={label} />
      <FlatList
        data={solveData(data)}
        key={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <>
            <View
              style={{ backgroundColor: colors.bottom }}
              className="shadow-2xl rounded-md m-4"
            >
              <View className="flex-row justify-between p-4 space-x-2">
                <View className="space-y-3  items-center">
                  <Text
                    className="text-lg"
                    style={[Fonts.rabar, { color: colors.text }]}
                  >
                    {item.id}
                  </Text>
                  <MaterialIcons
                    name="chrome-reader-mode"
                    size={25}
                    color={colors.placeholderColor}
                  />
                </View>
                <View>
                  <Text
                    className="leading-7 mx-4 text-right"
                    style={[Fonts.rabar, { color: colors.text }]}
                  >
                    {item.desc}
                  </Text>
                </View>
              </View>
            </View>
            {item.lessons && (
              <FlatList
                data={solveData(item.lessons)}
                horizontal
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() =>
                      nav.navigate("Learn", {
                        lessons: item,
                        mainData : data,

                      })
                    }
                    className={`mx-4 ${`bg-indigo-600`} w-[100px] rounded-full shadow-md h-[100px] items-center justify-center`}
                  >
                    <AntDesign name="staro" size={40} color={"white"} />
                  </TouchableOpacity>
                )}
              />
            )}
          </>
        )}
      />
    </View>
  );
}

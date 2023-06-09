import {
  View,
  Text,
  SafeAreaView,
  Platform,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
} from "react-native";
import React, { useContext, useState } from "react";
import {
  AntDesign,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { ProgressBar } from "react-native-paper";
import SelectContext, { Scontext } from "../context/SelectContext";
import Button from "../components/Button";
import Fonts from "../styles/Fonts";
import { useTheme } from "@react-navigation/native";
export default function Learn() {
  const width = Dimensions.get("screen").height;
  const CTX = useContext(Scontext);
  const [currentID, setCurrentID] = useState("");
  const Data = [
    {
      id: "1",
      img: require("../assets/icourse.png"),
    },
    {
      id: "2",
      img: require("../assets/icourse.png"),
    },
    {
      img: require("../assets/icourse.png"),
      id: "3",
    },
    {
      id: "4",
      img: require("../assets/icourse.png"),
    },
  ];
  const { colors } = useTheme();

  function handSelect(id) {
    if (CTX.id === id) {
      CTX.setIds("");
    } else {
      CTX.setIds(id);
    }
  }
  return (
    <>
      <SafeAreaView
        className={`${Platform.OS === "android" ? "mt-10" : "mt-5"}`}
      >
        <View className="mx-4">
          <ProgressBar
            visible={true}
            color="indigo"
            style={{ height: 14 }}
            className="rounded-lg  drop-shadow-2xl bg-gray-200 shadow-lg"
            progress={0.1}
          />
        </View>
        <View className="mt-4 mx-4 space-y-4">
          <Text
            className="text-lg text-right"
            style={[Fonts.rabar, { color: colors.text }]}
          >
            یا دروست ب هەلبژێرە
          </Text>
          <View className="flex-row justify-end items-center space-x-4">
            <Text
              className="text-base text-right"
              style={[Fonts.rabar, { color: colors.text }]}
            >
              سێڤ
            </Text>
            <MaterialCommunityIcons
              color={colors.placeholderColor}
              name="label"
              size={20}
            />
          </View>
        </View>
        <SafeAreaView className="justify-center">
          <FlatList
            data={Data}
            numColumns={2}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={{
                  width: 150,
                  height: 200,
                }}
                onPress={() => handSelect(item.id)}
                className={`border-indigo-100  
              my-4 mx-auto border-[2px]
              rounded-md  `}
              >
                <Image
                  resizeMode="contain"
                  className="w-full h-full"
                  source={{
                    uri: "https://pngfre.com/wp-content/uploads/apple-98-964x1024.png",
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
                    className="text-[16px]"
                    style={[Fonts.rabar, { color: colors.text }]}
                  >
                    Apple
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
          <View className="items-center mt-2">
            <TouchableOpacity className="bg-green-600 items-center h-10 justify-center w-[90%] rounded-lg">
              <Text style={[Fonts.rabar]} className="text-white text-lg">
                پشت راستم
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </SafeAreaView>
    </>
  );
}

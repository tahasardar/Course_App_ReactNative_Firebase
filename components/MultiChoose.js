import { View, Text } from "react-native";
import React from "react";
import { FlatList } from "react-native";

export default function MultiChoose({renderItem,data,numColumns}) {
  return (
    <View>
      <FlatList
        data={data}
        numColumns={numColumns}
        scrollEnabled={false}
        key={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

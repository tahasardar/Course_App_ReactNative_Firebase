import React, { useState } from "react";
import { View, Text } from "react-native";

const MeasureViewSize = () => {
  const [viewSize, setViewSize] = useState({ width: 0, height: 0 });

  const handleLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    setViewSize({ width, height });
  };

  return (
    <View onLayout={handleLayout} className='flex-1 items-center justify-center'>
      <Text>
        View Size: {viewSize.width} x {viewSize.height}
      </Text>
    </View>
  );
};

export default MeasureViewSize;

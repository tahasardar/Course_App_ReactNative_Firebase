import { Animated } from "react-native";

export const handleAirhorn = async (slideAnimation) => {
  try {
    Animated.timing(slideAnimation, {
      toValue: 1,
      duration: 100,
      useNativeDriver: false,
    }).start();
  } catch (e) {}
};
export const handleButtonUp = (slideAnimation) => {
  Animated.timing(slideAnimation, {
    toValue: 0,
    duration: 50,
    useNativeDriver: false,
  }).start();
};


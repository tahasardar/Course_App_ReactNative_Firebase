import React, { useEffect, useMemo, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { useFonts } from "expo-font";
import * as Splash from "expo-splash-screen";
import Main from "./screens/Main";
import LogIn from "./screens/LogIn";
import SignUp from "./screens/SignUp";
import Dashboard from "./screens/Dashboard";
import DarkTheme from "./theme/DarkTheme";
import LightTheme from "./theme/LightTheme";
import { AppContext } from "./context/AppContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Root from "./screens/Root";
import Learn from "./screens/Learn";
import SelectContext from "./context/SelectContext";
import MeasureViewSize from "./screens/MeasureViewSize";
import Verbs from "./screens/verbs";
export default function App() {
  const Stack = createNativeStackNavigator();
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [rootname, setRootname] = useState("Home");
  const [isSetProgress, setIsSetProgress] = useState(false);
  const appContext = useMemo(() => {
    return {
      isDarkTheme,
      setIsDarkTheme,
      isSetProgress,
      setIsSetProgress,
    };
  });
  const [isFontLoaded] = useFonts({
    icourse: require("./fonts/icourse.ttf"),
    rabar: require("./fonts/rabar.ttf"),
  });

  useEffect(() => {
    async function prepare() {
      await Splash.preventAutoHideAsync();
    }
    async function GetStuff() {
      await AsyncStorage.getItem("islogin").then((e) => {
        setRootname(e);
      });
      await AsyncStorage.getItem("theme").then((e) => {
        if (e === "yes") {
          setIsDarkTheme(true);
        } else {
          setIsDarkTheme(false);
        }
      });
    }
    GetStuff();
    prepare();
  }, []);

  if (!isFontLoaded) {
    return undefined;
  } else {
    Splash.hideAsync();
  }

  return (
    <SelectContext>
      <NavigationContainer theme={isDarkTheme ? DarkTheme : LightTheme}>
        <AppContext.Provider value={appContext}>
          <Stack.Navigator
            initialRouteName={rootname}
            screenOptions={{
              headerShown: false,
              animation: "slide_from_left",
            }}
          >
            <Stack.Screen name="Home" component={Main} />
            <Stack.Screen name="Dash" component={Root} />
            <Stack.Screen name="LogIn" component={LogIn} />
            <Stack.Screen name="SignUp" component={SignUp} />
            <Stack.Screen name="Learn" component={Learn} />
            <Stack.Screen name="Verbs" component={Verbs} />
            <Stack.Screen name="Size" component={MeasureViewSize} />
          </Stack.Navigator>
        </AppContext.Provider>
      </NavigationContainer>
    </SelectContext>
  );
}

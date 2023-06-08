import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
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
import { firebase } from "./Firebase";
import { AppContext } from "./context/AppContext";
export default function App() {
  const Stack = createNativeStackNavigator();
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const appContext = useMemo(() => {
    return {
      isDarkTheme,
      setIsDarkTheme,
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

    prepare();
  }, []);

  if (!isFontLoaded) {
    return undefined;
  } else {
    Splash.hideAsync();
  }

  return (
    <NavigationContainer theme={isDarkTheme ? DarkTheme : LightTheme}>
      <AppContext.Provider value={appContext}>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: "slide_from_left",
          }}
        >
          <Stack.Screen name="Home" component={Main} />
          <Stack.Screen name="Dash" component={Dashboard} />
          <Stack.Screen name="LogIn" component={LogIn} />
          <Stack.Screen name="SignUp" component={SignUp} />
        </Stack.Navigator>
      </AppContext.Provider>
    </NavigationContainer>
  );
}

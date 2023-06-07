import React, {useEffect, useLayoutEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { useFonts } from "expo-font";
import * as Splash from "expo-splash-screen";
import Main from "./screens/Main";
import LogIn from "./screens/LogIn";
import SignUp from "./screens/SignUp";
import Dashboard from "./screens/Dashboard";
import {firebase} from './Firebase';
export default function App() {
  const Stack = createNativeStackNavigator();
  const [CheckUser, setCheckUser] = useState(false);
  const [isFontLoaded] = useFonts({
    'icourse': require("./fonts/icourse.ttf"),
    'rabar': require("./fonts/rabar.ttf"),
  });
 
  useLayoutEffect(()=>{
    const sub = firebase.auth().onAuthStateChanged((user)=>{
      if(user){
        alert('yes')
      }
    })
    return ()=> sub();
  },[])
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
    <>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
          initialRouteName={"Home"}
        >
          <Stack.Screen name="Home" component={Main} />
          <Stack.Screen name="LogIn" component={LogIn} />
          <Stack.Screen name="SignUp" component={SignUp} />
          <Stack.Screen name="Dash" component={Dashboard} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

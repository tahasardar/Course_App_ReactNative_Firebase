import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Dashboard from "./Dashboard";
import { AntDesign } from "@expo/vector-icons";
import { useTheme } from "@react-navigation/native";
const Tab = createBottomTabNavigator();
export default function Root() {
  const { colors } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          borderTopWidth: 0,
          backgroundColor: colors.bottom,
        },
      }}
    >
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused, color }) => (
            <AntDesign
              name="home"
              color={colors.placeholderColor}
              size={focused ? 30 : 25}
            />
          ),
        }}
        name="dashboard"
        component={Dashboard}
      />
    </Tab.Navigator>
  );
}

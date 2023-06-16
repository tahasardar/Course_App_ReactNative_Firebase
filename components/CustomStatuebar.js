import React from "react";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { StatusBar } from "expo-status-bar";

export default function CustomStatuebar({}) {
  const { isDarkTheme } = useContext(AppContext);
  return <StatusBar style={isDarkTheme ? "light" : "dark"} />;
}

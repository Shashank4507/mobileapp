import React from "react";
import { View, StyleSheet, useColorScheme } from "react-native";
import { StatusBar } from "expo-status-bar";
import { getColors } from "@/utils/colors";

export default function ScreenContainer({ children, style }) {
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  const styles = createStyles(colors);

  return (
    <View style={[styles.container, style]}>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      {children}
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
  });

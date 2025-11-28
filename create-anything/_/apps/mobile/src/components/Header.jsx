import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getColors } from "@/utils/colors";

export default function Header({
  title,
  leftButton,
  rightButton,
  isScrolled = false,
  style,
}) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  const styles = createStyles(colors);

  return (
    <View
      style={[
        styles.header,
        { paddingTop: insets.top },
        isScrolled && styles.headerScrolled,
        style,
      ]}
    >
      <View style={styles.headerContent}>
        {leftButton ? (
          <TouchableOpacity
            style={styles.headerButton}
            onPress={leftButton.onPress}
          >
            {leftButton.icon}
          </TouchableOpacity>
        ) : (
          <View style={styles.headerButton} />
        )}

        <Text style={styles.headerTitle}>{title}</Text>

        {rightButton ? (
          <TouchableOpacity
            style={styles.headerButton}
            onPress={rightButton.onPress}
          >
            {rightButton.icon}
            {rightButton.badge && <View style={styles.badge} />}
          </TouchableOpacity>
        ) : (
          <View style={styles.headerButton} />
        )}
      </View>
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    header: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      backgroundColor: colors.background,
      borderBottomWidth: 0,
      borderBottomColor: colors.border,
    },
    headerScrolled: {
      borderBottomWidth: 1,
    },
    headerContent: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 12,
    },
    headerButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.surfaceElevated,
      borderWidth: 1,
      borderColor: colors.border,
      justifyContent: "center",
      alignItems: "center",
    },
    headerTitle: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 18,
      color: colors.textPrimary,
    },
    badge: {
      position: "absolute",
      top: 8,
      right: 8,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.error,
    },
  });

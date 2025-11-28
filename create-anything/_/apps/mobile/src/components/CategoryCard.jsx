import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { getColors } from "@/utils/colors";

export default function CategoryCard({ category, isSelected, onPress }) {
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  const styles = createStyles(colors, isSelected);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.iconContainer}>
        <Text style={styles.emoji}>{category.emoji}</Text>
      </View>
      <Text style={styles.name}>{category.name}</Text>
    </TouchableOpacity>
  );
}

const createStyles = (colors, isSelected) =>
  StyleSheet.create({
    container: {
      alignItems: "center",
      marginRight: 16,
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 12,
      backgroundColor: isSelected ? colors.primary : "transparent",
      borderWidth: 1,
      borderColor: isSelected ? colors.primary : colors.border,
      minWidth: 80,
    },
    iconContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: isSelected ? colors.surfaceElevated : colors.surface,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 8,
    },
    emoji: {
      fontSize: 24,
    },
    name: {
      fontSize: 12,
      color: isSelected ? colors.textInverse : colors.textPrimary,
      fontWeight: isSelected ? "600" : "500",
      textAlign: "center",
    },
  });

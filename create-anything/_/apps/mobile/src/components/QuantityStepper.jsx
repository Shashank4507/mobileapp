import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { Minus, Plus } from "lucide-react-native";
import { getColors } from "@/utils/colors";

export default function QuantityStepper({
  quantity,
  onIncrement,
  onDecrement,
  size = "medium",
}) {
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  const isSmall = size === "small";
  const iconSize = isSmall ? 16 : 18;
  const styles = createStyles(colors, size);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={onDecrement}>
        <Minus size={iconSize} color={colors.textPrimary} />
      </TouchableOpacity>

      <Text style={styles.quantityText}>{quantity}</Text>

      <TouchableOpacity style={styles.button} onPress={onIncrement}>
        <Plus size={iconSize} color={colors.textPrimary} />
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (colors, size) => {
  const isSmall = size === "small";
  const buttonSize = isSmall ? 28 : 32;
  const fontSize = isSmall ? 14 : 16;
  const horizontalPadding = isSmall ? 4 : 6;
  const verticalPadding = isSmall ? 4 : 6;
  const textMargin = isSmall ? 12 : 16;

  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: horizontalPadding,
      paddingVertical: verticalPadding,
    },
    button: {
      width: buttonSize,
      height: buttonSize,
      borderRadius: buttonSize / 2,
      backgroundColor: colors.surfaceElevated,
      justifyContent: "center",
      alignItems: "center",
    },
    quantityText: {
      fontFamily: "Inter_500Medium",
      fontSize: fontSize,
      color: colors.textPrimary,
      marginHorizontal: textMargin,
      minWidth: 16,
      textAlign: "center",
    },
  });
};

import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { Image } from "expo-image";
import { Clock, Plus, Minus } from "lucide-react-native";
import { getColors } from "@/utils/colors";

export default function ProductCard({
  item,
  quantity,
  onQuantityChange,
  width,
}) {
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  const styles = createStyles(colors, width);

  const discountPercentage = Math.round(
    ((item.mrp - item.price) / item.mrp) * 100,
  );

  return (
    <View style={styles.container}>
      {/* Product Image - Full card background */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          contentFit="cover"
          transition={200}
        />

        {/* Delivery time badge - Top left */}
        <View style={styles.deliveryBadge}>
          <Clock size={10} color={colors.textPrimary} />
          <Text style={styles.deliveryText}>{item.deliveryTime}</Text>
        </View>

        {/* Discount badge - Top right */}
        {discountPercentage > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{discountPercentage}% OFF</Text>
          </View>
        )}

        {/* Product Details Overlay - Bottom section */}
        <View style={styles.detailsOverlay}>
          <View style={styles.productInfo}>
            <Text style={styles.name} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.weight}>{item.weight}</Text>

            <View style={styles.priceRow}>
              <Text style={styles.price}>₹{item.price}</Text>
              {item.mrp > item.price && (
                <Text style={styles.mrp}>₹{item.mrp}</Text>
              )}
            </View>
          </View>

          {/* ADD button or Quantity controls */}
          <View style={styles.actionContainer}>
            {quantity === 0 ? (
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => onQuantityChange(item.id, 1)}
              >
                <Text style={styles.addButtonText}>ADD</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.quantityContainer}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => onQuantityChange(item.id, quantity - 1)}
                >
                  <Minus size={14} color={colors.primary} />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => onQuantityChange(item.id, quantity + 1)}
                >
                  <Plus size={14} color={colors.primary} />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* See recipes link */}
      <TouchableOpacity style={styles.recipesButton}>
        <Text style={styles.recipesText}>See recipes ›</Text>
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (colors, width) =>
  StyleSheet.create({
    container: {
      width: width,
      marginBottom: 16,
    },
    imageContainer: {
      height: 180,
      borderRadius: 12,
      overflow: "hidden",
      position: "relative",
      backgroundColor: colors.surface,
    },
    image: {
      width: "100%",
      height: "100%",
    },
    deliveryBadge: {
      position: "absolute",
      top: 8,
      left: 8,
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "rgba(0, 0, 0, 0.7)",
      paddingHorizontal: 6,
      paddingVertical: 3,
      borderRadius: 4,
    },
    deliveryText: {
      color: colors.textPrimary,
      fontSize: 10,
      fontWeight: "500",
      marginLeft: 2,
    },
    discountBadge: {
      position: "absolute",
      top: 8,
      right: 8,
      backgroundColor: "#FF4444",
      paddingHorizontal: 6,
      paddingVertical: 3,
      borderRadius: 4,
    },
    discountText: {
      color: colors.textPrimary,
      fontSize: 10,
      fontWeight: "600",
    },
    detailsOverlay: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: "rgba(15, 15, 35, 0.9)",
      paddingHorizontal: 12,
      paddingVertical: 10,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
    },
    productInfo: {
      flex: 1,
      marginRight: 8,
    },
    name: {
      fontSize: 13,
      color: colors.textPrimary,
      fontWeight: "600",
      marginBottom: 2,
    },
    weight: {
      fontSize: 11,
      color: colors.textSecondary,
      marginBottom: 4,
    },
    priceRow: {
      flexDirection: "row",
      alignItems: "center",
    },
    price: {
      fontSize: 14,
      color: colors.textPrimary,
      fontWeight: "700",
    },
    mrp: {
      fontSize: 12,
      color: "#8B8FA3",
      textDecorationLine: "line-through",
      marginLeft: 6,
    },
    actionContainer: {
      alignItems: "flex-end",
    },
    addButton: {
      backgroundColor: "#00D4AA",
      paddingHorizontal: 16,
      paddingVertical: 6,
      borderRadius: 6,
      minWidth: 50,
      alignItems: "center",
    },
    addButtonText: {
      color: "#0F0F23",
      fontSize: 12,
      fontWeight: "700",
    },
    quantityContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#00D4AA",
      borderRadius: 6,
      paddingHorizontal: 4,
    },
    quantityButton: {
      padding: 6,
    },
    quantityText: {
      color: "#0F0F23",
      fontSize: 14,
      fontWeight: "600",
      marginHorizontal: 8,
      minWidth: 20,
      textAlign: "center",
    },
    recipesButton: {
      paddingTop: 6,
    },
    recipesText: {
      color: "#00D4AA",
      fontSize: 12,
      fontWeight: "500",
    },
  });

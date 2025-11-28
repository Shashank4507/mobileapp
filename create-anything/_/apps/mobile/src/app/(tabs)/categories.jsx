import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";
import { getColors } from "@/utils/colors";

const { width } = Dimensions.get("window");

export default function CategoriesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  // Detailed categories with subcategories
  const categories = [
    {
      id: "vegetables",
      name: "Vegetables",
      emoji: "🥕",
      description: "Fresh organic vegetables",
      count: 25,
      subcategories: ["Root Vegetables", "Leafy Greens", "Peppers", "Squash"],
    },
    {
      id: "fruits",
      name: "Fruits",
      emoji: "🍎",
      description: "Seasonal fresh fruits",
      count: 18,
      subcategories: ["Citrus", "Berries", "Stone Fruits", "Tropical"],
    },
    {
      id: "flowers",
      name: "Flowers",
      emoji: "🌸",
      description: "Beautiful fresh flowers",
      count: 12,
      subcategories: ["Roses", "Seasonal Blooms", "Bouquets", "Plants"],
    },
    {
      id: "herbs",
      name: "Herbs",
      emoji: "🌿",
      description: "Aromatic cooking herbs",
      count: 15,
      subcategories: ["Cooking Herbs", "Medicinal", "Aromatics", "Microgreens"],
    },
    {
      id: "seeds",
      name: "Seeds & Saplings",
      emoji: "🌱",
      description: "Grow your own garden",
      count: 8,
      subcategories: [
        "Vegetable Seeds",
        "Flower Seeds",
        "Saplings",
        "Planters",
      ],
    },
    {
      id: "organic",
      name: "Organic Specials",
      emoji: "🌾",
      description: "Certified organic produce",
      count: 20,
      subcategories: [
        "Certified Organic",
        "Pesticide Free",
        "Farm Fresh",
        "Seasonal",
      ],
    },
  ];

  if (!fontsLoaded) {
    return null;
  }

  const handleCategoryPress = (categoryId) => {
    // Navigate to category products screen
    router.push(`/category/${categoryId}`);
  };

  const styles = createStyles(colors);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Categories</Text>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }} // Space for floating tab bar
      >
        <View style={styles.grid}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
              onPress={() => handleCategoryPress(category.id)}
              activeOpacity={0.7}
            >
              <View style={styles.emojiContainer}>
                <Text style={styles.emoji}>{category.emoji}</Text>
              </View>

              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.categoryDescription}>
                {category.description}
              </Text>
              <Text style={styles.itemCount}>{category.count} items</Text>

              <View style={styles.subcategoriesContainer}>
                {category.subcategories.slice(0, 2).map((sub, index) => (
                  <View key={index} style={styles.subcategoryTag}>
                    <Text style={styles.subcategoryText}>{sub}</Text>
                  </View>
                ))}
                {category.subcategories.length > 2 && (
                  <Text style={styles.moreText}>
                    +{category.subcategories.length - 2} more
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Featured Section */}
        <View style={styles.featuredSection}>
          <Text style={styles.sectionTitle}>Shop by Season</Text>

          <TouchableOpacity style={styles.seasonalCard}>
            <Text style={styles.seasonalEmoji}>🍂</Text>
            <View style={styles.seasonalContent}>
              <Text style={styles.seasonalTitle}>Fall Harvest Special</Text>
              <Text style={styles.seasonalDescription}>
                Get 20% off on seasonal vegetables and autumn flowers
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.seasonalCard}>
            <Text style={styles.seasonalEmoji}>🌻</Text>
            <View style={styles.seasonalContent}>
              <Text style={styles.seasonalTitle}>
                Fresh Flower Arrangements
              </Text>
              <Text style={styles.seasonalDescription}>
                Custom bouquets for every occasion, delivered fresh daily
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#0F0F23", // Dark background matching home
    },
    header: {
      paddingHorizontal: 20,
      paddingVertical: 16,
      backgroundColor: "#0F0F23",
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: "700",
      color: "#FFFFFF",
    },
    content: {
      flex: 1,
      paddingHorizontal: 20,
    },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      marginTop: 20,
    },
    categoryCard: {
      width: (width - 52) / 2,
      backgroundColor: "#1A1A2E", // Card background
      borderRadius: 16,
      borderWidth: 1,
      borderColor: "rgba(255, 255, 255, 0.1)",
      padding: 16,
      marginBottom: 12,
    },
    emojiContainer: {
      width: 48,
      height: 48,
      backgroundColor: "rgba(0, 212, 170, 0.1)",
      borderRadius: 24,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 12,
    },
    emoji: {
      fontSize: 24,
    },
    categoryName: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 16,
      color: "#FFFFFF",
      marginBottom: 4,
    },
    categoryDescription: {
      fontFamily: "Inter_400Regular",
      fontSize: 13,
      color: "#B8BCC8",
      marginBottom: 8,
      lineHeight: 18,
    },
    itemCount: {
      fontFamily: "Inter_500Medium",
      fontSize: 12,
      color: "#00D4AA",
      marginBottom: 12,
    },
    subcategoriesContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 4,
    },
    subcategoryTag: {
      backgroundColor: "rgba(255, 255, 255, 0.05)",
      borderRadius: 8,
      paddingHorizontal: 6,
      paddingVertical: 3,
    },
    subcategoryText: {
      fontFamily: "Inter_400Regular",
      fontSize: 10,
      color: "#8B8FA3",
    },
    moreText: {
      fontFamily: "Inter_400Regular",
      fontSize: 10,
      color: "#8B8FA3",
      marginTop: 3,
    },
    featuredSection: {
      marginTop: 24,
    },
    sectionTitle: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 20,
      color: "#FFFFFF",
      marginBottom: 16,
    },
    seasonalCard: {
      backgroundColor: "#1A1A2E",
      borderRadius: 16,
      padding: 20,
      marginBottom: 12,
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: "rgba(255, 255, 255, 0.1)",
    },
    seasonalEmoji: {
      fontSize: 32,
      marginRight: 16,
    },
    seasonalContent: {
      flex: 1,
    },
    seasonalTitle: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 16,
      color: "#FFFFFF",
      marginBottom: 4,
    },
    seasonalDescription: {
      fontFamily: "Inter_400Regular",
      fontSize: 14,
      color: "#B8BCC8",
      lineHeight: 20,
    },
  });

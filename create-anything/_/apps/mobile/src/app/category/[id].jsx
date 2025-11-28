import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TextInput,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";
import { ArrowLeft, Search, Filter } from "lucide-react-native";
import { getColors } from "@/utils/colors";
import ScreenContainer from "@/components/ScreenContainer";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";

const { width } = Dimensions.get("window");

export default function CategoryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState({});
  const [sortBy, setSortBy] = useState("popular");

  // Category info
  const categoryInfo = {
    vegetables: {
      name: "Vegetables",
      emoji: "🥕",
      description: "Fresh organic vegetables",
    },
    fruits: {
      name: "Fruits",
      emoji: "🍎",
      description: "Seasonal fresh fruits",
    },
    flowers: {
      name: "Flowers",
      emoji: "🌸",
      description: "Beautiful fresh flowers",
    },
    herbs: {
      name: "Herbs",
      emoji: "🌿",
      description: "Aromatic cooking herbs",
    },
    seeds: {
      name: "Seeds & Saplings",
      emoji: "🌱",
      description: "Grow your own garden",
    },
    organic: {
      name: "Organic Specials",
      emoji: "🌾",
      description: "Certified organic produce",
    },
  };

  // Extended products for each category
  const allProducts = {
    vegetables: [
      {
        id: 1,
        name: "Fresh Carrots",
        description: "Organic carrots, perfect for cooking",
        price: 3.99,
        rating: 4.5,
        image:
          "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400&h=300&fit=crop",
      },
      {
        id: 3,
        name: "Fresh Spinach",
        description: "Organic spinach leaves",
        price: 2.99,
        rating: 4.3,
        image:
          "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop",
      },
      {
        id: 7,
        name: "Red Bell Peppers",
        description: "Sweet and crunchy bell peppers",
        price: 4.99,
        rating: 4.6,
        image:
          "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=300&fit=crop",
      },
      {
        id: 8,
        name: "Fresh Broccoli",
        description: "Green and nutritious broccoli",
        price: 3.49,
        rating: 4.4,
        image:
          "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop",
      },
      {
        id: 9,
        name: "Cherry Tomatoes",
        description: "Sweet cherry tomatoes",
        price: 5.99,
        rating: 4.7,
        image:
          "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=300&fit=crop",
      },
    ],
    fruits: [
      {
        id: 6,
        name: "Green Apples",
        description: "Crisp and fresh green apples",
        price: 4.49,
        rating: 4.6,
        image:
          "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop",
      },
      {
        id: 10,
        name: "Fresh Bananas",
        description: "Ripe and sweet bananas",
        price: 2.99,
        rating: 4.5,
        image:
          "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop",
      },
      {
        id: 11,
        name: "Strawberries",
        description: "Sweet and juicy strawberries",
        price: 6.99,
        rating: 4.8,
        image:
          "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=300&fit=crop",
      },
      {
        id: 12,
        name: "Oranges",
        description: "Fresh citrus oranges",
        price: 3.99,
        rating: 4.4,
        image:
          "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=400&h=300&fit=crop",
      },
    ],
    flowers: [
      {
        id: 2,
        name: "Red Roses",
        description: "Beautiful fresh red roses",
        price: 12.99,
        rating: 4.8,
        image:
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
      },
      {
        id: 4,
        name: "Sunflowers",
        description: "Bright and cheerful sunflowers",
        price: 8.99,
        rating: 4.7,
        image:
          "https://images.unsplash.com/photo-1597848212624-e46eb8558ae4?w=400&h=300&fit=crop",
      },
      {
        id: 13,
        name: "Tulips",
        description: "Colorful spring tulips",
        price: 9.99,
        rating: 4.6,
        image:
          "https://images.unsplash.com/photo-1524386416438-98b9b2d4b433?w=400&h=300&fit=crop",
      },
      {
        id: 14,
        name: "Lilies",
        description: "Elegant white lilies",
        price: 11.99,
        rating: 4.7,
        image:
          "https://images.unsplash.com/photo-1524336194126-5d7b486a4a2b?w=400&h=300&fit=crop",
      },
    ],
    herbs: [
      {
        id: 5,
        name: "Fresh Basil",
        description: "Aromatic basil herbs",
        price: 1.99,
        rating: 4.4,
        image:
          "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=400&h=300&fit=crop",
      },
      {
        id: 15,
        name: "Mint Leaves",
        description: "Fresh mint leaves",
        price: 2.49,
        rating: 4.5,
        image:
          "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&h=300&fit=crop",
      },
      {
        id: 16,
        name: "Rosemary",
        description: "Fragrant rosemary sprigs",
        price: 2.99,
        rating: 4.3,
        image:
          "https://images.unsplash.com/photo-1628556254631-e7aac28f6295?w=400&h=300&fit=crop",
      },
    ],
  };

  if (!fontsLoaded) {
    return null;
  }

  const currentCategory = categoryInfo[id] || {
    name: "Category",
    description: "",
    emoji: "📦",
  };
  const products = allProducts[id] || [];

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleQuantityChange = (productId, quantity) => {
    setCart((prev) => ({
      ...prev,
      [productId]: quantity,
    }));
  };

  const handleBack = () => {
    router.back();
  };

  const handleFilter = () => {
    // Filter functionality would be implemented here
    console.log("Filter pressed");
  };

  const styles = createStyles(colors);

  return (
    <ScreenContainer>
      <Header
        title={currentCategory.name}
        leftButton={{
          icon: <ArrowLeft size={24} color={colors.textPrimary} />,
          onPress: handleBack,
        }}
        rightButton={{
          icon: <Filter size={24} color={colors.textPrimary} />,
          onPress: handleFilter,
        }}
      />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
      >
        {/* Category Header */}
        <View style={styles.categoryHeader}>
          <View style={styles.categoryIcon}>
            <Text style={styles.emoji}>{currentCategory.emoji}</Text>
          </View>
          <View style={styles.categoryInfo}>
            <Text style={styles.categoryName}>{currentCategory.name}</Text>
            <Text style={styles.categoryDescription}>
              {currentCategory.description}
            </Text>
            <Text style={styles.itemCount}>
              {products.length} items available
            </Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder={`Search in ${currentCategory.name.toLowerCase()}...`}
            placeholderTextColor={colors.placeholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Sort Options */}
        <View style={styles.sortContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.sortOptions}>
              {["popular", "price-low", "price-high", "rating"].map(
                (option) => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.sortButton,
                      sortBy === option && styles.sortButtonActive,
                    ]}
                    onPress={() => setSortBy(option)}
                  >
                    <Text
                      style={[
                        styles.sortButtonText,
                        sortBy === option && styles.sortButtonTextActive,
                      ]}
                    >
                      {option === "popular"
                        ? "Popular"
                        : option === "price-low"
                          ? "Price: Low to High"
                          : option === "price-high"
                            ? "Price: High to Low"
                            : "Rating"}
                    </Text>
                  </TouchableOpacity>
                ),
              )}
            </View>
          </ScrollView>
        </View>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              {searchQuery
                ? `No results found for "${searchQuery}"`
                : "No products available"}
            </Text>
          </View>
        ) : (
          <View style={styles.productsGrid}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                item={product}
                quantity={cart[product.id] || 0}
                onQuantityChange={handleQuantityChange}
                width={(width - 52) / 2}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    content: {
      flex: 1,
      paddingHorizontal: 20,
      marginTop: 88,
    },
    categoryHeader: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 20,
      marginTop: 20,
      marginBottom: 20,
      flexDirection: "row",
      alignItems: "center",
    },
    categoryIcon: {
      width: 60,
      height: 60,
      backgroundColor: colors.primaryLight,
      borderRadius: 30,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    emoji: {
      fontSize: 28,
    },
    categoryInfo: {
      flex: 1,
    },
    categoryName: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 20,
      color: colors.textPrimary,
      marginBottom: 4,
    },
    categoryDescription: {
      fontFamily: "Inter_400Regular",
      fontSize: 14,
      color: colors.textSecondary,
      marginBottom: 8,
      lineHeight: 20,
    },
    itemCount: {
      fontFamily: "Inter_500Medium",
      fontSize: 12,
      color: colors.primary,
    },
    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 14,
      marginBottom: 20,
    },
    searchInput: {
      flex: 1,
      fontFamily: "Inter_400Regular",
      fontSize: 16,
      color: colors.textPrimary,
      marginLeft: 12,
    },
    sortContainer: {
      marginBottom: 20,
    },
    sortOptions: {
      flexDirection: "row",
      paddingRight: 20,
      gap: 12,
    },
    sortButton: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 20,
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    sortButtonActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    sortButtonText: {
      fontFamily: "Inter_500Medium",
      fontSize: 14,
      color: colors.textPrimary,
    },
    sortButtonTextActive: {
      color: colors.textInverse,
    },
    productsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      gap: 12,
    },
    emptyState: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 60,
    },
    emptyStateText: {
      fontFamily: "Inter_400Regular",
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: "center",
    },
  });

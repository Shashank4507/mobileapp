import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TextInput,
  useColorScheme,
  TouchableOpacity,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";
import { MapPin, Search, Mic, ChevronDown, Clock } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { getColors } from "@/utils/colors";
import ScreenContainer from "@/components/ScreenContainer";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState({});

  // Categories matching Blinkit style
  const categories = [
    { id: "all", name: "All", emoji: "🛒" },
    { id: "vegetables", name: "Vegetables", emoji: "🥕" },
    { id: "fruits", name: "Fruits", emoji: "🍎" },
    { id: "flowers", name: "Flowers", emoji: "🌸" },
    { id: "dairy", name: "Dairy", emoji: "🥛" },
    { id: "snacks", name: "Snacks", emoji: "🍿" },
    { id: "beverages", name: "Beverages", emoji: "🥤" },
  ];

  // Products with MRP and discount pricing like Blinkit
  const products = [
    {
      id: 1,
      name: "Fresh Carrots",
      description: "Organic carrots, perfect for cooking",
      price: 39,
      mrp: 59,
      weight: "1 kg",
      category: "vegetables",
      rating: 4.5,
      deliveryTime: "8 mins",
      image:
        "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400&h=300&fit=crop",
    },
    {
      id: 2,
      name: "Red Roses Bouquet",
      description: "Beautiful fresh red roses",
      price: 129,
      mrp: 199,
      weight: "6 pieces",
      category: "flowers",
      rating: 4.8,
      deliveryTime: "15 mins",
      image:
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
    },
    {
      id: 3,
      name: "Fresh Spinach",
      description: "Organic spinach leaves",
      price: 29,
      mrp: 45,
      weight: "500 g",
      category: "vegetables",
      rating: 4.3,
      deliveryTime: "8 mins",
      image:
        "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop",
    },
    {
      id: 4,
      name: "Sunflowers",
      description: "Bright and cheerful sunflowers",
      price: 89,
      mrp: 120,
      weight: "3 pieces",
      category: "flowers",
      rating: 4.7,
      deliveryTime: "12 mins",
      image:
        "https://images.unsplash.com/photo-1597848212624-e46eb8558ae4?w=400&h=300&fit=crop",
    },
    {
      id: 5,
      name: "Amul Fresh Milk",
      description: "Fresh toned milk",
      price: 27,
      mrp: 30,
      weight: "500 ml",
      category: "dairy",
      rating: 4.6,
      deliveryTime: "8 mins",
      image:
        "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop",
    },
    {
      id: 6,
      name: "Green Apples",
      description: "Crisp and fresh green apples",
      price: 149,
      mrp: 180,
      weight: "1 kg",
      category: "fruits",
      rating: 4.6,
      deliveryTime: "8 mins",
      image:
        "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop",
    },
  ];

  if (!fontsLoaded) {
    return null;
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleQuantityChange = (productId, quantity) => {
    setCart((prev) => ({
      ...prev,
      [productId]: quantity,
    }));
  };

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Header with gradient - matching Blinkit */}
        <LinearGradient
          colors={["#1E3A8A", "#3B82F6"]}
          style={[styles.header, { paddingTop: insets.top + 16 }]}
        >
          <View style={styles.locationRow}>
            <View style={styles.deliveryTimeContainer}>
              <Clock size={16} color="#FFFFFF" />
              <Text style={styles.deliveryTimeText}>Delivery in 8 minutes</Text>
            </View>

            <TouchableOpacity style={styles.locationContainer}>
              <MapPin size={16} color="#FFFFFF" />
              <Text style={styles.locationText}>Home - Sector 12, Noida</Text>
              <ChevronDown size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Content container with seamless background */}
        <View style={styles.contentContainer}>
          {/* Search Bar with voice icon */}
          <View style={styles.searchContainer}>
            <Search size={20} color="#8B8FA3" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for vegetables, fruits, flowers..."
              placeholderTextColor="rgba(255, 255, 255, 0.4)"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <TouchableOpacity style={styles.micButton}>
              <Mic size={20} color="#8B8FA3" />
            </TouchableOpacity>
          </View>

          {/* Categories horizontal scroll */}
          <View style={styles.section}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.categoriesRow}>
                {categories.map((category) => (
                  <CategoryCard
                    key={category.id}
                    category={category}
                    isSelected={selectedCategory === category.id}
                    onPress={() => setSelectedCategory(category.id)}
                  />
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Featured Banner */}
          <View style={styles.banner}>
            <Text style={styles.bannerTitle}>
              Great deals on fruits & vegetables
            </Text>
            <Text style={styles.bannerSubtitle}>
              Up to 50% off • Free delivery
            </Text>
          </View>

          {/* Products Grid */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === "all"
                ? "Frequently bought"
                : categories.find((cat) => cat.id === selectedCategory)?.name ||
                  "Products"}
            </Text>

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
          </View>

          {/* Featured this week section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Featured this week</Text>
            <View style={styles.productsGrid}>
              {products.slice(0, 4).map((product) => (
                <ProductCard
                  key={`featured-${product.id}`}
                  item={product}
                  quantity={cart[product.id] || 0}
                  onQuantityChange={handleQuantityChange}
                  width={(width - 52) / 2}
                />
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#0F0F23",
    },
    scrollContainer: {
      flex: 1,
    },
    header: {
      paddingHorizontal: 20,
      paddingBottom: 16,
    },
    locationRow: {
      alignItems: "flex-start",
    },
    deliveryTimeContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 8,
    },
    deliveryTimeText: {
      color: "#FFFFFF",
      fontSize: 14,
      fontWeight: "600",
      marginLeft: 4,
    },
    locationContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    locationText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "500",
      marginLeft: 4,
      marginRight: 4,
      flex: 1,
    },
    contentContainer: {
      backgroundColor: "#0F0F23",
      paddingHorizontal: 20,
      flex: 1,
    },
    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#1A1A2E",
      borderWidth: 1,
      borderColor: "rgba(255, 255, 255, 0.1)",
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 14,
      marginBottom: 20,
      marginTop: 16,
    },
    searchInput: {
      flex: 1,
      fontSize: 16,
      color: "#FFFFFF",
      marginLeft: 12,
    },
    micButton: {
      padding: 4,
    },
    banner: {
      backgroundColor: "rgba(0, 212, 170, 0.1)",
      borderRadius: 16,
      padding: 20,
      marginBottom: 24,
      borderWidth: 1,
      borderColor: "rgba(0, 212, 170, 0.2)",
    },
    bannerTitle: {
      fontSize: 18,
      color: "#FFFFFF",
      fontWeight: "600",
      marginBottom: 4,
    },
    bannerSubtitle: {
      fontSize: 14,
      color: "#B8BCC8",
    },
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      fontSize: 18,
      color: "#FFFFFF",
      fontWeight: "600",
      marginBottom: 16,
    },
    categoriesRow: {
      flexDirection: "row",
      paddingRight: 20,
    },
    productsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      gap: 12,
    },
  });

import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  useColorScheme,
} from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";
import { ShoppingCart, Trash2, Plus, Clock, MapPin } from "lucide-react-native";
import { getColors } from "@/utils/colors";
import ScreenContainer from "@/components/ScreenContainer";
import Header from "@/components/Header";
import QuantityStepper from "@/components/QuantityStepper";

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  // Sample cart items
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Fresh Carrots",
      description: "Organic carrots, perfect for cooking",
      price: 3.99,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400&h=300&fit=crop",
    },
    {
      id: 2,
      name: "Red Roses",
      description: "Beautiful fresh red roses",
      price: 12.99,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
    },
    {
      id: 4,
      name: "Sunflowers",
      description: "Bright and cheerful sunflowers",
      price: 8.99,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1597848212624-e46eb8558ae4?w=400&h=300&fit=crop",
    },
  ]);

  const [selectedTimeSlot, setSelectedTimeSlot] = useState("today-4pm");

  if (!fontsLoaded) {
    return null;
  }

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      setCartItems((prevItems) =>
        prevItems.filter((item) => item.id !== itemId),
      );
    } else {
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item,
        ),
      );
    }
  };

  const removeItem = (itemId) => {
    Alert.alert(
      "Remove Item",
      "Are you sure you want to remove this item from your cart?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => updateQuantity(itemId, 0),
        },
      ],
    );
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const deliveryFee = 2.99;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const handleCheckout = () => {
    Alert.alert(
      "Order Placed!",
      `Your order for ${totalItems} items has been placed successfully. Total: $${total.toFixed(2)}`,
      [{ text: "OK", onPress: () => router.push("/(tabs)/home") }],
    );
  };

  const timeSlots = [
    { id: "today-2pm", label: "Today 2:00 PM", available: false },
    { id: "today-4pm", label: "Today 4:00 PM", available: true },
    { id: "today-6pm", label: "Today 6:00 PM", available: true },
    { id: "tomorrow-10am", label: "Tomorrow 10:00 AM", available: true },
  ];

  const styles = createStyles(colors);

  if (cartItems.length === 0) {
    return (
      <ScreenContainer>
        <Header title="Cart" />
        <View style={styles.emptyContainer}>
          <ShoppingCart size={64} color={colors.textTertiary} />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyDescription}>
            Add some fresh vegetables and flowers to get started
          </Text>
          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => router.push("/(tabs)/home")}
          >
            <Text style={styles.shopButtonText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <Header title={`Cart (${totalItems} items)`} />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        {/* Delivery Address */}
        <View style={styles.addressCard}>
          <MapPin size={20} color={colors.primary} />
          <View style={styles.addressInfo}>
            <Text style={styles.addressTitle}>Deliver to</Text>
            <Text style={styles.addressText}>
              123 Main Street, City, State 12345
            </Text>
          </View>
          <TouchableOpacity style={styles.changeButton}>
            <Text style={styles.changeButtonText}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* Delivery Time Slots */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Time</Text>
          <View style={styles.timeSlotsContainer}>
            {timeSlots.map((slot) => (
              <TouchableOpacity
                key={slot.id}
                style={[
                  styles.timeSlot,
                  selectedTimeSlot === slot.id && styles.timeSlotSelected,
                  !slot.available && styles.timeSlotDisabled,
                ]}
                onPress={() => slot.available && setSelectedTimeSlot(slot.id)}
                disabled={!slot.available}
              >
                <Clock
                  size={16}
                  color={
                    !slot.available
                      ? colors.textTertiary
                      : selectedTimeSlot === slot.id
                        ? colors.primary
                        : colors.textSecondary
                  }
                />
                <Text
                  style={[
                    styles.timeSlotText,
                    selectedTimeSlot === slot.id && styles.timeSlotTextSelected,
                    !slot.available && styles.timeSlotTextDisabled,
                  ]}
                >
                  {slot.label}
                </Text>
                {!slot.available && (
                  <Text style={styles.unavailableText}>Full</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Cart Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Items</Text>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.cartItem}>
              <Image
                source={{ uri: item.image }}
                style={styles.itemImage}
                contentFit="cover"
              />

              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDescription}>{item.description}</Text>
                <Text style={styles.itemPrice}>
                  ${item.price.toFixed(2)} each
                </Text>
              </View>

              <View style={styles.itemActions}>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeItem(item.id)}
                >
                  <Trash2 size={16} color={colors.error} />
                </TouchableOpacity>

                <QuantityStepper
                  quantity={item.quantity}
                  onIncrement={() => updateQuantity(item.id, item.quantity + 1)}
                  onDecrement={() =>
                    updateQuantity(item.id, Math.max(0, item.quantity - 1))
                  }
                  size="small"
                />
              </View>
            </View>
          ))}
        </View>

        {/* Order Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Order Summary</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>${deliveryFee.toFixed(2)}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax</Text>
            <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Checkout Button */}
      <View
        style={[
          styles.checkoutContainer,
          { paddingBottom: insets.bottom + 16 },
        ]}
      >
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={handleCheckout}
        >
          <Text style={styles.checkoutButtonText}>
            Proceed to Checkout • ${total.toFixed(2)}
          </Text>
        </TouchableOpacity>
      </View>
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
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 40,
    },
    emptyTitle: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 24,
      color: colors.textPrimary,
      marginTop: 24,
      marginBottom: 12,
    },
    emptyDescription: {
      fontFamily: "Inter_400Regular",
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: "center",
      marginBottom: 32,
      lineHeight: 24,
    },
    shopButton: {
      backgroundColor: colors.primary,
      borderRadius: 25,
      paddingVertical: 16,
      paddingHorizontal: 32,
    },
    shopButtonText: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 16,
      color: colors.textInverse,
    },
    addressCard: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 16,
      marginTop: 20,
      marginBottom: 20,
      flexDirection: "row",
      alignItems: "center",
    },
    addressInfo: {
      flex: 1,
      marginLeft: 12,
    },
    addressTitle: {
      fontFamily: "Inter_500Medium",
      fontSize: 14,
      color: colors.textSecondary,
      marginBottom: 4,
    },
    addressText: {
      fontFamily: "Inter_400Regular",
      fontSize: 16,
      color: colors.textPrimary,
      lineHeight: 22,
    },
    changeButton: {
      backgroundColor: colors.primary,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    changeButtonText: {
      fontFamily: "Inter_500Medium",
      fontSize: 14,
      color: colors.textInverse,
    },
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 18,
      color: colors.textPrimary,
      marginBottom: 16,
    },
    timeSlotsContainer: {
      gap: 12,
    },
    timeSlot: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
    },
    timeSlotSelected: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLight,
    },
    timeSlotDisabled: {
      opacity: 0.5,
    },
    timeSlotText: {
      fontFamily: "Inter_500Medium",
      fontSize: 16,
      color: colors.textPrimary,
      marginLeft: 12,
      flex: 1,
    },
    timeSlotTextSelected: {
      color: colors.primary,
    },
    timeSlotTextDisabled: {
      color: colors.textTertiary,
    },
    unavailableText: {
      fontFamily: "Inter_400Regular",
      fontSize: 12,
      color: colors.error,
    },
    cartItem: {
      backgroundColor: colors.surfaceElevated,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 12,
      marginBottom: 12,
      flexDirection: "row",
      alignItems: "center",
    },
    itemImage: {
      width: 72,
      height: 72,
      borderRadius: 12,
      marginRight: 12,
    },
    itemDetails: {
      flex: 1,
    },
    itemName: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 16,
      color: colors.textPrimary,
      marginBottom: 4,
    },
    itemDescription: {
      fontFamily: "Inter_400Regular",
      fontSize: 13,
      color: colors.textSecondary,
      marginBottom: 8,
      lineHeight: 18,
    },
    itemPrice: {
      fontFamily: "Inter_500Medium",
      fontSize: 14,
      color: colors.primary,
    },
    itemActions: {
      alignItems: "center",
      gap: 12,
    },
    removeButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      justifyContent: "center",
      alignItems: "center",
    },
    summaryCard: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 20,
      marginBottom: 24,
    },
    summaryTitle: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 18,
      color: colors.textPrimary,
      marginBottom: 16,
    },
    summaryRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
    },
    summaryLabel: {
      fontFamily: "Inter_400Regular",
      fontSize: 16,
      color: colors.textSecondary,
    },
    summaryValue: {
      fontFamily: "Inter_500Medium",
      fontSize: 16,
      color: colors.textPrimary,
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: 12,
    },
    totalLabel: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 18,
      color: colors.textPrimary,
    },
    totalValue: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 18,
      color: colors.primary,
    },
    checkoutContainer: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: colors.background,
      paddingHorizontal: 20,
      paddingTop: 16,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    checkoutButton: {
      backgroundColor: colors.primary,
      borderRadius: 25,
      paddingVertical: 16,
      justifyContent: "center",
      alignItems: "center",
    },
    checkoutButtonText: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 16,
      color: colors.textInverse,
    },
  });

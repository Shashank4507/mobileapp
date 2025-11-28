import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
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
import {
  User,
  MapPin,
  Clock,
  CreditCard,
  Bell,
  HelpCircle,
  Settings,
  LogOut,
  ChevronRight,
  Star,
  Gift,
} from "lucide-react-native";
import { getColors } from "@/utils/colors";
import ScreenContainer from "@/components/ScreenContainer";
import Header from "@/components/Header";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleMenuPress = (action) => {
    switch (action) {
      case "orders":
        Alert.alert("Orders", "Order history would appear here");
        break;
      case "addresses":
        Alert.alert("Addresses", "Address management would appear here");
        break;
      case "payments":
        Alert.alert("Payments", "Payment methods would appear here");
        break;
      case "notifications":
        Alert.alert("Notifications", "Notification settings would appear here");
        break;
      case "help":
        Alert.alert("Help", "Help center would appear here");
        break;
      case "settings":
        Alert.alert("Settings", "App settings would appear here");
        break;
      case "logout":
        Alert.alert("Logout", "Are you sure you want to logout?", [
          { text: "Cancel", style: "cancel" },
          { text: "Logout", style: "destructive", onPress: () => {} },
        ]);
        break;
      default:
        break;
    }
  };

  const menuItems = [
    {
      id: "orders",
      title: "My Orders",
      icon: Clock,
      color: colors.primary,
      description: "View order history and track deliveries",
    },
    {
      id: "addresses",
      title: "Delivery Addresses",
      icon: MapPin,
      color: "#3B82F6",
      description: "Manage your delivery locations",
    },
    {
      id: "payments",
      title: "Payment Methods",
      icon: CreditCard,
      color: "#8B5CF6",
      description: "Add or update payment options",
    },
    {
      id: "notifications",
      title: "Notifications",
      icon: Bell,
      color: "#F59E0B",
      description: "Manage your notification preferences",
    },
  ];

  const supportItems = [
    {
      id: "help",
      title: "Help Center",
      icon: HelpCircle,
      color: "#10B981",
    },
    {
      id: "settings",
      title: "Settings",
      icon: Settings,
      color: "#6B7280",
    },
  ];

  const styles = createStyles(colors);

  return (
    <ScreenContainer>
      <Header title="Profile" />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <User size={32} color={colors.primary} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>John Doe</Text>
            <Text style={styles.userEmail}>john.doe@example.com</Text>
            <Text style={styles.userPhone}>+1 (555) 123-4567</Text>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>24</Text>
            <Text style={styles.statLabel}>Total Orders</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>4.8</Text>
            <View style={styles.ratingRow}>
              <Star size={12} color="#FFCC44" fill="#FFCC44" />
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>$486</Text>
            <Text style={styles.statLabel}>Total Saved</Text>
          </View>
        </View>

        {/* Loyalty Card */}
        <View style={styles.loyaltyCard}>
          <View style={styles.loyaltyHeader}>
            <Gift size={24} color={colors.primary} />
            <Text style={styles.loyaltyTitle}>Fresh Rewards</Text>
          </View>
          <Text style={styles.loyaltyDescription}>
            You have 850 points • Earn 100 more for a free delivery!
          </Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: "85%" }]} />
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => handleMenuPress(item.id)}
            >
              <View
                style={[
                  styles.menuIcon,
                  { backgroundColor: `${item.color}15` },
                ]}
              >
                <item.icon size={20} color={item.color} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                {item.description && (
                  <Text style={styles.menuDescription}>{item.description}</Text>
                )}
              </View>
              <ChevronRight size={20} color={colors.textTertiary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          {supportItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => handleMenuPress(item.id)}
            >
              <View
                style={[
                  styles.menuIcon,
                  { backgroundColor: `${item.color}15` },
                ]}
              >
                <item.icon size={20} color={item.color} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
              </View>
              <ChevronRight size={20} color={colors.textTertiary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => handleMenuPress("logout")}
        >
          <LogOut size={20} color={colors.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appVersion}>Fresh Delivery v1.0.0</Text>
          <Text style={styles.appCopyright}>
            © 2024 Fresh Delivery. All rights reserved.
          </Text>
        </View>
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
    profileHeader: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 20,
      marginTop: 20,
      flexDirection: "row",
      alignItems: "center",
    },
    avatar: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: colors.primaryLight,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    profileInfo: {
      flex: 1,
    },
    userName: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 18,
      color: colors.textPrimary,
      marginBottom: 4,
    },
    userEmail: {
      fontFamily: "Inter_400Regular",
      fontSize: 14,
      color: colors.textSecondary,
      marginBottom: 2,
    },
    userPhone: {
      fontFamily: "Inter_400Regular",
      fontSize: 14,
      color: colors.textSecondary,
    },
    editButton: {
      backgroundColor: colors.primary,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    editButtonText: {
      fontFamily: "Inter_500Medium",
      fontSize: 14,
      color: colors.textInverse,
    },
    statsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 16,
      gap: 12,
    },
    statCard: {
      flex: 1,
      backgroundColor: colors.surfaceElevated,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 16,
      alignItems: "center",
    },
    statNumber: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 24,
      color: colors.primary,
      marginBottom: 4,
    },
    statLabel: {
      fontFamily: "Inter_400Regular",
      fontSize: 12,
      color: colors.textSecondary,
    },
    ratingRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    loyaltyCard: {
      backgroundColor: colors.primaryLight,
      borderRadius: 16,
      padding: 20,
      marginTop: 16,
    },
    loyaltyHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 8,
    },
    loyaltyTitle: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 18,
      color: colors.textPrimary,
      marginLeft: 8,
    },
    loyaltyDescription: {
      fontFamily: "Inter_400Regular",
      fontSize: 14,
      color: colors.textSecondary,
      marginBottom: 16,
      lineHeight: 20,
    },
    progressBar: {
      height: 6,
      backgroundColor: colors.surface,
      borderRadius: 3,
      overflow: "hidden",
    },
    progressFill: {
      height: "100%",
      backgroundColor: colors.primary,
      borderRadius: 3,
    },
    section: {
      marginTop: 32,
    },
    sectionTitle: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 18,
      color: colors.textPrimary,
      marginBottom: 16,
    },
    menuItem: {
      backgroundColor: colors.surfaceElevated,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 8,
    },
    menuIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    menuContent: {
      flex: 1,
    },
    menuTitle: {
      fontFamily: "Inter_500Medium",
      fontSize: 16,
      color: colors.textPrimary,
      marginBottom: 2,
    },
    menuDescription: {
      fontFamily: "Inter_400Regular",
      fontSize: 13,
      color: colors.textSecondary,
      lineHeight: 18,
    },
    logoutButton: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      marginTop: 32,
    },
    logoutText: {
      fontFamily: "Inter_500Medium",
      fontSize: 16,
      color: colors.error,
      marginLeft: 8,
    },
    appInfo: {
      alignItems: "center",
      marginTop: 32,
      paddingBottom: 20,
    },
    appVersion: {
      fontFamily: "Inter_400Regular",
      fontSize: 14,
      color: colors.textTertiary,
      marginBottom: 4,
    },
    appCopyright: {
      fontFamily: "Inter_400Regular",
      fontSize: 12,
      color: colors.textTertiary,
      textAlign: "center",
    },
  });

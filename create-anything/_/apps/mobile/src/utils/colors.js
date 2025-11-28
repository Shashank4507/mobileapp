export const Colors = {
  light: {
    // Base colors
    background: "#FFFFFF",
    surface: "#F7F8FA",
    surfaceElevated: "#FFFFFF",

    // Text colors
    textPrimary: "#0A1C1C",
    textSecondary: "#6B7280",
    textTertiary: "#9CA3AF",
    textInverse: "#FFFFFF",

    // Brand colors
    primary: "#18A04F",
    primaryLight: "#F0F9F2",

    // Border colors
    border: "#E6E8EB",
    borderLight: "#F3F4F6",

    // Semantic colors
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6",

    // Other colors
    overlay: "rgba(0, 0, 0, 0.5)",
    shadowColor: "#000",
    placeholder: "#A3ADB5",
  },
  dark: {
    // Base colors - matching Blinkit dark theme
    background: "#0F0F23", // Deep blue-black background
    surface: "#1A1A2E", // Slightly lighter surface
    surfaceElevated: "#16213E", // Card background

    // Text colors
    textPrimary: "#FFFFFF",
    textSecondary: "#B8BCC8",
    textTertiary: "#8B8FA3",
    textInverse: "#0F0F23",

    // Brand colors - green theme for grocery
    primary: "#00D4AA", // Bright green for add buttons
    primaryLight: "rgba(0, 212, 170, 0.1)",

    // Header gradient colors
    headerStart: "#1E3A8A", // Deep blue
    headerEnd: "#3B82F6", // Lighter blue

    // Border colors
    border: "#2A2A3E",
    borderLight: "#232338",

    // Semantic colors
    success: "#00D4AA",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6",

    // Product specific colors
    discountBg: "#FF4444", // Red for discount badges
    discountText: "#FFFFFF",
    mrpText: "#8B8FA3", // Strikethrough price color

    // Other colors
    overlay: "rgba(0, 0, 0, 0.7)",
    shadowColor: "#000",
    placeholder: "rgba(255, 255, 255, 0.4)",
  },
};

// Always use dark theme for the Blinkit-style design
export const getColors = (colorScheme) => {
  return Colors.dark; // Force dark theme like Blinkit
};

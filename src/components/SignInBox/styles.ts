import { StyleSheet } from "react-native";
import { initialWindowMetrics } from "react-native-safe-area-context";

export const styles = StyleSheet.create({
  container: {
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingBottom: (initialWindowMetrics?.insets.bottom ?? 0) + 32,
  },
});

import { StyleSheet } from "react-native";
import { COLORS } from "../../theme";
import { initialWindowMetrics } from "react-native-safe-area-context";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BLACK_SECONDARY,
    paddingTop: (initialWindowMetrics?.insets.top ?? 0) + 17,
  },
});

import { ReactNode } from "react";
import { View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Colors } from "@/constants";

type GradientCardProps = {
  children: ReactNode;
};

export default function GradientCard({ children }: GradientCardProps) {
  return (
    <LinearGradient
      colors={["rgba(255, 255, 255, 0.12)", "rgba(124, 58, 237, 0.20)"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.aboutGradientBorder}
    >
      <View style={styles.cardContainer}>{children}</View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  aboutGradientBorder: {
    borderRadius: 20,
    padding: 1,
    overflow: "hidden",
  },
  cardContainer: {
    width: "100%",
    backgroundColor: Colors.cardBackgroundLight,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.surface,
    padding: 15,
    gap: 10,
  },
});

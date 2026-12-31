import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { COLORS, FONT_SIZE, RADIUS, SPACING } from "../constants/theme";

export interface PortfolioGridProps {
  images: readonly string[];
  proName: string;
}

export function PortfolioGrid({ images, proName }: PortfolioGridProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Portfolio ({images.length})</Text>
      <View style={styles.grid}>
        {images.map((uri, index) => (
          <View key={uri} style={styles.tile}>
            <Image
              source={{ uri }}
              style={styles.image}
              accessibilityLabel={`${proName} portfolio photo ${index + 1}`}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: SPACING.md,
  },
  heading: {
    fontSize: FONT_SIZE.lg,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
  },
  tile: {
    width: "48%",
    aspectRatio: 3 / 2,
    borderRadius: RADIUS.md,
    overflow: "hidden",
    backgroundColor: COLORS.surfaceMuted,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});

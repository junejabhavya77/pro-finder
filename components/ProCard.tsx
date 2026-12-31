import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import {
  COLORS,
  FONT_SIZE,
  RADIUS,
  SERVICE_LABELS,
  SPACING,
} from "../constants/theme";
import { Pro } from "../types";

export interface ProCardProps {
  pro: Pro;
  onPress: (pro: Pro) => void;
}

export function ProCard({ pro, onPress }: ProCardProps) {
  return (
    <Pressable
      onPress={() => onPress(pro)}
      accessibilityRole="button"
      accessibilityLabel={`View profile of ${pro.name}, rated ${pro.rating} out of 5, ${pro.hourlyRate} rupees per hour`}
      style={({ pressed }) => [
        styles.card,
        pressed ? styles.cardPressed : undefined,
      ]}
    >
      <Image source={{ uri: pro.avatarUrl }} style={styles.avatar} />

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.name} numberOfLines={1}>
            {pro.name}
          </Text>
          <Text style={styles.rate}>₹{pro.hourlyRate.toLocaleString()}/hr</Text>
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.city}>{pro.city}</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.rating}>
            ★ {pro.rating.toFixed(1)} ({pro.reviewCount})
          </Text>
        </View>

        <View style={styles.badges}>
          {pro.services.map((service) => (
            <View key={service} style={styles.badge}>
              <Text style={styles.badgeText}>{SERVICE_LABELS[service]}</Text>
            </View>
          ))}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
    alignItems: "center",
  },
  cardPressed: {
    opacity: 0.85,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceMuted,
  },
  content: {
    flex: 1,
    gap: SPACING.xs,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: SPACING.sm,
  },
  name: {
    flex: 1,
    fontSize: FONT_SIZE.md,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  rate: {
    fontSize: FONT_SIZE.sm,
    fontWeight: "700",
    color: COLORS.primary,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  city: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
  },
  dot: {
    color: COLORS.textMuted,
  },
  rating: {
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
    color: COLORS.ratingStar,
  },
  badges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
    marginTop: 2,
  },
  badge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  badgeText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: "600",
    color: COLORS.primary,
  },
});

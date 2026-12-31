import React, { useEffect, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { PortfolioGrid } from "../../components/PortfolioGrid";
import { StateView } from "../../components/StateView";
import {
  COLORS,
  FONT_SIZE,
  RADIUS,
  SERVICE_LABELS,
  SPACING,
  TOUCH_TARGET,
} from "../../constants/theme";
import { fetchProById } from "../../data";
import { Pro } from "../../types";

export default function ProDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const proId = Array.isArray(id) ? id[0] : id;

  const [pro, setPro] = useState<Pro | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      if (!proId) {
        setError("Missing professional ID.");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);
      try {
        const result = await fetchProById(proId, { delayMs: 250 });
        if (isMounted) {
          setPro(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Failed to load pro details."
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void load();
    return () => {
      isMounted = false;
    };
  }, [proId]);

  if (isLoading) {
    return <StateView variant="loading" title="Loading profile..." />;
  }

  if (error || !pro) {
    return (
      <StateView
        variant="error"
        title="Profile unavailable"
        message={error ?? "This professional could not be found."}
        actionLabel="Back to List"
        onAction={() => router.back()}
      />
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.headerCard}>
        <Image source={{ uri: pro.avatarUrl }} style={styles.avatar} />
        <Text style={styles.name}>{pro.name}</Text>
        <Text style={styles.meta}>
          {pro.city} • ★ {pro.rating.toFixed(1)} ({pro.reviewCount} reviews)
        </Text>
        <Text style={styles.rate}>₹{pro.hourlyRate.toLocaleString()} / hour</Text>

        <View style={styles.badges}>
          {pro.services.map((service) => (
            <View key={service} style={styles.badge}>
              <Text style={styles.badgeText}>{SERVICE_LABELS[service]}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.bio}>{pro.bio}</Text>
      </View>

      <PortfolioGrid images={pro.portfolio} proName={pro.name} />

      <Pressable
        onPress={() =>
          router.push({ pathname: "/booking/[proId]", params: { proId: pro.id } })
        }
        accessibilityRole="button"
        accessibilityLabel={`Request booking with ${pro.name}`}
        style={({ pressed }) => [
          styles.ctaButton,
          pressed ? styles.ctaPressed : undefined,
        ]}
      >
        <Text style={styles.ctaText}>Request Booking</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, gap: SPACING.xl, paddingBottom: SPACING.xxl },
  headerCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    gap: SPACING.sm,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceMuted,
  },
  name: { fontSize: FONT_SIZE.xl, fontWeight: "700", color: COLORS.textPrimary },
  meta: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  rate: { fontSize: FONT_SIZE.lg, fontWeight: "700", color: COLORS.primary },
  badges: { flexDirection: "row", flexWrap: "wrap", gap: SPACING.xs },
  badge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  badgeText: { fontSize: FONT_SIZE.xs, fontWeight: "600", color: COLORS.primary },
  bio: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
  ctaButton: {
    minHeight: TOUCH_TARGET.minHeight,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaPressed: { opacity: 0.85 },
  ctaText: {
    color: COLORS.textOnPrimary,
    fontSize: FONT_SIZE.md,
    fontWeight: "700",
  },
});

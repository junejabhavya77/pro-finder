import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  COLORS,
  EVENT_TYPE_LABELS,
  FONT_SIZE,
  RADIUS,
  SPACING,
  TOUCH_TARGET,
} from "../constants/theme";
import { VALID_EVENT_TYPES } from "../utils/bookingValidation";

function readParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }
  return value ?? "";
}

interface SummaryRowProps {
  label: string;
  value: string;
}

function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export default function ConfirmationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    requestId?: string | string[];
    proName?: string | string[];
    eventType?: string | string[];
    date?: string | string[];
    startTime?: string | string[];
    hours?: string | string[];
    address?: string | string[];
    notes?: string | string[];
    estimatedTotal?: string | string[];
  }>();

  const requestId = readParam(params.requestId) || "REQ-000000";
  const proName = readParam(params.proName) || "Media Professional";
  const rawEventType = readParam(params.eventType);
  const matchedType = VALID_EVENT_TYPES.find((item) => item === rawEventType);
  const eventLabel = matchedType
    ? EVENT_TYPE_LABELS[matchedType]
    : rawEventType || "Event";

  const date = readParam(params.date);
  const startTime = readParam(params.startTime);
  const hours = readParam(params.hours);
  const address = readParam(params.address);
  const notes = readParam(params.notes);
  const estimatedTotal = Number(readParam(params.estimatedTotal));

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.banner}>
        <Text style={styles.badgeText}>REQUEST SENT</Text>
        <Text style={styles.title}>Booking Request Submitted</Text>
        <Text style={styles.subtitle}>
          Reference ID: {requestId}. {proName} will review and confirm shortly.
        </Text>
      </View>

      <View style={styles.card}>
        <SummaryRow label="Professional" value={proName} />
        <SummaryRow label="Event Type" value={eventLabel} />
        <SummaryRow label="Date & Time" value={`${date} at ${startTime}`} />
        <SummaryRow label="Duration" value={`${hours} hour(s)`} />
        <SummaryRow label="Address" value={address} />
        {notes ? <SummaryRow label="Notes" value={notes} /> : null}
        <SummaryRow
          label="Estimated Total"
          value={
            Number.isFinite(estimatedTotal)
              ? `₹${estimatedTotal.toLocaleString()}`
              : "—"
          }
        />
      </View>

      <Pressable
        onPress={() => router.replace("/")}
        accessibilityRole="button"
        accessibilityLabel="Return to Pro Finder list"
        style={({ pressed }) => [
          styles.button,
          pressed ? styles.buttonPressed : undefined,
        ]}
      >
        <Text style={styles.buttonText}>Back to Pro List</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, gap: SPACING.lg, paddingBottom: SPACING.xxl },
  banner: {
    backgroundColor: COLORS.successLight,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: "center",
    gap: SPACING.xs,
  },
  badgeText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: "700",
    color: COLORS.success,
    letterSpacing: 1,
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: "700",
    color: COLORS.textPrimary,
    textAlign: "center",
  },
  subtitle: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  row: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceMuted,
    paddingBottom: SPACING.sm,
    gap: 2,
  },
  rowLabel: {
    fontSize: FONT_SIZE.xs,
    fontWeight: "600",
    color: COLORS.textMuted,
    textTransform: "uppercase",
  },
  rowValue: {
    fontSize: FONT_SIZE.md,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  button: {
    minHeight: TOUCH_TARGET.minHeight,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPressed: { opacity: 0.85 },
  buttonText: {
    color: COLORS.textOnPrimary,
    fontSize: FONT_SIZE.md,
    fontWeight: "700",
  },
});

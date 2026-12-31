import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { FormField } from "../../components/FormField";
import { StateView } from "../../components/StateView";
import {
  COLORS,
  EVENT_TYPE_LABELS,
  FONT_SIZE,
  RADIUS,
  SPACING,
  TOUCH_TARGET,
} from "../../constants/theme";
import { ALL_PROS } from "../../data";
import { BookingFormErrors, EventType } from "../../types";
import {
  createBookingConfirmation,
  hasBookingFormErrors,
  VALID_EVENT_TYPES,
  validateBookingForm,
} from "../../utils/bookingValidation";
import { getProById } from "../../utils/proFilters";

export default function BookingFormScreen() {
  const router = useRouter();
  const { proId } = useLocalSearchParams<{ proId?: string | string[] }>();
  const resolvedProId = Array.isArray(proId) ? proId[0] : proId;
  const pro = resolvedProId ? getProById(ALL_PROS, resolvedProId) : undefined;

  const [eventType, setEventType] = useState<EventType | "">("");
  const [date, setDate] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("");
  const [hours, setHours] = useState<string>("2");
  const [address, setAddress] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [errors, setErrors] = useState<BookingFormErrors>({});

  if (!pro) {
    return (
      <StateView
        variant="error"
        title="Pro not found"
        message="Unable to start a booking for this professional."
        actionLabel="Back to List"
        onAction={() => router.replace("/")}
      />
    );
  }

  const clearError = (field: keyof BookingFormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const parsedHours = Number(hours.trim());
  const estimatedTotal =
    Number.isInteger(parsedHours) && parsedHours >= 1 && parsedHours <= 12
      ? pro.hourlyRate * parsedHours
      : null;

  const handleSubmit = () => {
    const nextErrors = validateBookingForm({
      eventType,
      date,
      startTime,
      hours,
      address,
      notes,
    });
    setErrors(nextErrors);

    if (hasBookingFormErrors(nextErrors) || !eventType) {
      return;
    }

    const confirmation = createBookingConfirmation(pro, {
      proId: pro.id,
      eventType,
      date: date.trim(),
      startTime: startTime.trim(),
      hours: parsedHours,
      address: address.trim(),
      notes: notes.trim() || undefined,
    });

    router.replace({
      pathname: "/confirmation",
      params: {
        requestId: confirmation.requestId,
        proName: confirmation.proName,
        eventType: confirmation.eventType,
        date: confirmation.date,
        startTime: confirmation.startTime,
        hours: String(confirmation.hours),
        address: confirmation.address,
        notes: confirmation.notes ?? "",
        estimatedTotal: String(confirmation.estimatedTotal),
      },
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.summaryBanner}>
        <Text style={styles.proName}>Booking {pro.name}</Text>
        <Text style={styles.rateText}>
          ₹{pro.hourlyRate.toLocaleString()}/hr • {pro.city}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>
          Event Type <Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.chipRow}>
          {VALID_EVENT_TYPES.map((type) => {
            const active = eventType === type;
            return (
              <Pressable
                key={type}
                onPress={() => {
                  setEventType(type);
                  clearError("eventType");
                }}
                accessibilityRole="button"
                accessibilityLabel={`Event type ${EVENT_TYPE_LABELS[type]}`}
                style={[styles.chip, active ? styles.chipActive : undefined]}
              >
                <Text
                  style={[
                    styles.chipText,
                    active ? styles.chipTextActive : undefined,
                  ]}
                >
                  {EVENT_TYPE_LABELS[type]}
                </Text>
              </Pressable>
            );
          })}
        </View>
        {errors.eventType ? (
          <Text style={styles.errorText}>{errors.eventType}</Text>
        ) : null}
      </View>

      <FormField
        label="Event Date"
        value={date}
        onChangeText={(text) => {
          setDate(text);
          clearError("date");
        }}
        placeholder="YYYY-MM-DD (e.g. 2027-01-15)"
        error={errors.date}
        required
      />

      <FormField
        label="Start Time (24-hour)"
        value={startTime}
        onChangeText={(text) => {
          setStartTime(text);
          clearError("startTime");
        }}
        placeholder="HH:mm (e.g. 16:30)"
        error={errors.startTime}
        required
      />

      <FormField
        label="Duration (1–12 hours)"
        value={hours}
        onChangeText={(text) => {
          setHours(text);
          clearError("hours");
        }}
        placeholder="e.g. 3"
        keyboardType="number-pad"
        error={errors.hours}
        required
      />

      <FormField
        label="Event Address"
        value={address}
        onChangeText={(text) => {
          setAddress(text);
          clearError("address");
        }}
        placeholder="Venue name, street, and city"
        error={errors.address}
        required
      />

      <FormField
        label="Notes (optional)"
        value={notes}
        onChangeText={(text) => {
          setNotes(text);
          clearError("notes");
        }}
        placeholder="Shot list, theme, or parking instructions..."
        multiline
        error={errors.notes}
      />

      {estimatedTotal !== null ? (
        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>Estimated Total</Text>
          <Text style={styles.totalValue}>
            ₹{estimatedTotal.toLocaleString()}
          </Text>
        </View>
      ) : null}

      <Pressable
        onPress={handleSubmit}
        accessibilityRole="button"
        accessibilityLabel="Submit booking request"
        style={({ pressed }) => [
          styles.submitButton,
          pressed ? styles.submitPressed : undefined,
        ]}
      >
        <Text style={styles.submitText}>Submit Booking Request</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxl },
  summaryBanner: {
    backgroundColor: COLORS.primaryLight,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    gap: 2,
  },
  proName: { fontSize: FONT_SIZE.md, fontWeight: "700", color: COLORS.primary },
  rateText: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  section: { gap: SPACING.xs },
  label: { fontSize: FONT_SIZE.sm, fontWeight: "600", color: COLORS.textPrimary },
  required: { color: COLORS.error },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: SPACING.sm },
  chip: {
    minHeight: 40,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, fontWeight: "600" },
  chipTextActive: { color: COLORS.textOnPrimary },
  errorText: { fontSize: FONT_SIZE.xs, color: COLORS.error, fontWeight: "500" },
  totalBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  totalLabel: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, fontWeight: "600" },
  totalValue: { fontSize: FONT_SIZE.lg, color: COLORS.primary, fontWeight: "700" },
  submitButton: {
    minHeight: TOUCH_TARGET.minHeight,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
    marginTop: SPACING.sm,
  },
  submitPressed: { opacity: 0.85 },
  submitText: { color: COLORS.textOnPrimary, fontSize: FONT_SIZE.md, fontWeight: "700" },
});

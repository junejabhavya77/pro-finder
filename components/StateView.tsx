import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  COLORS,
  FONT_SIZE,
  RADIUS,
  SPACING,
  TOUCH_TARGET,
} from "../constants/theme";

export interface StateViewProps {
  variant: "loading" | "empty" | "error";
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const DEFAULTS = {
  loading: {
    title: "Loading pros...",
    message: "Fetching media professionals near you.",
  },
  empty: {
    title: "No pros match",
    message: "Try adjusting your search or clearing the active filters.",
  },
  error: {
    title: "Something went wrong",
    message: "We couldn't load the pros list. Please try again.",
  },
} as const;

export function StateView({
  variant,
  title,
  message,
  actionLabel,
  onAction,
}: StateViewProps) {
  const displayTitle = title ?? DEFAULTS[variant].title;
  const displayMessage = message ?? DEFAULTS[variant].message;

  return (
    <View
      style={styles.container}
      accessibilityRole={variant === "error" ? "alert" : "summary"}
    >
      {variant === "loading" ? (
        <ActivityIndicator size="large" color={COLORS.primary} />
      ) : null}

      <Text
        style={[
          styles.title,
          variant === "error" ? styles.errorTitle : undefined,
        ]}
      >
        {displayTitle}
      </Text>

      <Text style={styles.message}>{displayMessage}</Text>

      {actionLabel && onAction ? (
        <Pressable
          onPress={onAction}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          style={({ pressed }) => [
            styles.button,
            pressed ? styles.buttonPressed : undefined,
          ]}
        >
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING.xl,
    gap: SPACING.sm,
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: "700",
    color: COLORS.textPrimary,
    textAlign: "center",
    marginTop: SPACING.sm,
  },
  errorTitle: {
    color: COLORS.error,
  },
  message: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    textAlign: "center",
    maxWidth: 320,
    lineHeight: 20,
  },
  button: {
    marginTop: SPACING.md,
    minHeight: TOUCH_TARGET.minHeight,
    paddingHorizontal: SPACING.xl,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: COLORS.textOnPrimary,
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
  },
});

import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  COLORS,
  FONT_SIZE,
  RADIUS,
  SERVICE_LABELS,
  SORT_LABELS,
  SPACING,
  TOUCH_TARGET,
} from "../constants/theme";
import { ServiceType, SortOption } from "../types";

export interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (text: string) => void;
  selectedService: ServiceType | null;
  onSelectService: (service: ServiceType | null) => void;
  sortBy: SortOption;
  onSelectSort: (sort: SortOption) => void;
}

const SERVICES: readonly ServiceType[] = ["photo", "video", "drone", "reels"];
const SORT_OPTIONS: readonly SortOption[] = [
  "rating",
  "price_asc",
  "price_desc",
];

export function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedService,
  onSelectService,
  sortBy,
  onSelectSort,
}: SearchFilterBarProps) {
  return (
    <View style={styles.container}>
      <TextInput
        value={searchQuery}
        onChangeText={onSearchChange}
        placeholder="Search pros by name..."
        placeholderTextColor={COLORS.textMuted}
        accessibilityLabel="Search media professionals by name"
        style={styles.searchInput}
        clearButtonMode="while-editing"
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        <Pressable
          onPress={() => onSelectService(null)}
          accessibilityRole="button"
          accessibilityLabel="Filter by all services"
          style={[
            styles.chip,
            selectedService === null ? styles.chipActive : undefined,
          ]}
        >
          <Text
            style={[
              styles.chipText,
              selectedService === null ? styles.chipTextActive : undefined,
            ]}
          >
            All
          </Text>
        </Pressable>

        {SERVICES.map((service) => {
          const isActive = selectedService === service;
          return (
            <Pressable
              key={service}
              onPress={() => onSelectService(isActive ? null : service)}
              accessibilityRole="button"
              accessibilityLabel={`Filter by ${SERVICE_LABELS[service]}`}
              style={[styles.chip, isActive ? styles.chipActive : undefined]}
            >
              <Text
                style={[
                  styles.chipText,
                  isActive ? styles.chipTextActive : undefined,
                ]}
              >
                {SERVICE_LABELS[service]}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {SORT_OPTIONS.map((option) => {
          const isActive = sortBy === option;
          return (
            <Pressable
              key={option}
              onPress={() => onSelectSort(option)}
              accessibilityRole="button"
              accessibilityLabel={`Sort by ${SORT_LABELS[option]}`}
              style={[
                styles.sortChip,
                isActive ? styles.sortChipActive : undefined,
              ]}
            >
              <Text
                style={[
                  styles.sortChipText,
                  isActive ? styles.sortChipTextActive : undefined,
                ]}
              >
                {SORT_LABELS[option]}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: SPACING.sm,
  },
  searchInput: {
    minHeight: TOUCH_TARGET.minHeight,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    gap: SPACING.sm,
    paddingVertical: 2,
  },
  chip: {
    minHeight: 40,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceMuted,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  chipTextActive: {
    color: COLORS.textOnPrimary,
  },
  sortChip: {
    minHeight: 36,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surface,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sortChipActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  sortChipText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  sortChipTextActive: {
    color: COLORS.primary,
  },
});

import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ProCard } from "../components/ProCard";
import { SearchFilterBar } from "../components/SearchFilterBar";
import { StateView } from "../components/StateView";
import { COLORS, FONT_SIZE, SPACING } from "../constants/theme";
import { usePros } from "../hooks/usePros";
import { Pro } from "../types";

export default function ProListScreen() {
  const router = useRouter();
  const {
    pros,
    totalCount,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    selectedService,
    setSelectedService,
    sortBy,
    setSortBy,
    reload,
    resetFilters,
  } = usePros();

  const handleSelectPro = (pro: Pro) => {
    router.push({ pathname: "/pro/[id]", params: { id: pro.id } });
  };

  return (
    <View style={styles.container}>
      <SearchFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedService={selectedService}
        onSelectService={setSelectedService}
        sortBy={sortBy}
        onSelectSort={setSortBy}
      />

      <View style={styles.statusBar}>
        <Text style={styles.countText}>
          Showing {pros.length} of {totalCount} pros
        </Text>
        <Pressable
          onPress={() => void reload({ simulateError: true, delayMs: 250 })}
          accessibilityRole="button"
          accessibilityLabel="Simulate loading error"
        >
          <Text style={styles.testErrorText}>Test Error</Text>
        </Pressable>
      </View>

      {isLoading ? (
        <StateView variant="loading" />
      ) : error ? (
        <StateView
          variant="error"
          message={error}
          actionLabel="Retry"
          onAction={() => void reload({ simulateError: false })}
        />
      ) : pros.length === 0 ? (
        <StateView
          variant="empty"
          actionLabel="Clear Filters"
          onAction={resetFilters}
        />
      ) : (
        <FlatList
          data={pros}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProCard pro={item} onPress={handleSelectPro} />
          )}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  statusBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  countText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
    fontWeight: "600",
  },
  testErrorText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.error,
    fontWeight: "600",
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  separator: {
    height: SPACING.md,
  },
});

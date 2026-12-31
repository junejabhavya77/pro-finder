import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { COLORS } from "../constants/theme";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.surface },
          headerTintColor: COLORS.textPrimary,
          headerTitleStyle: { fontWeight: "700" },
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Pro Finder" }} />
        <Stack.Screen name="pro/[id]" options={{ title: "Pro Profile" }} />
        <Stack.Screen
          name="booking/[proId]"
          options={{ title: "Request Booking" }}
        />
        <Stack.Screen
          name="confirmation"
          options={{ title: "Booking Confirmed", headerBackVisible: false }}
        />
      </Stack>
    </>
  );
}

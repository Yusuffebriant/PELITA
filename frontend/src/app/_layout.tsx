import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#1d4ed8" },
          headerTintColor: "#ffffff",
          headerTitleStyle: { fontWeight: "700" },
          contentStyle: { backgroundColor: "#f1f5f9" },
        }}
      >
        <Stack.Screen name="index" options={{ title: "PELITA" }} />
        <Stack.Screen name="explore" options={{ title: "Explore" }} />
      </Stack>
    </>
  );
}
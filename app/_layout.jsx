import { ClerkProvider } from "@clerk/clerk-expo";
import { Slot } from "expo-router";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "../assets/Constants/colors";

export default function RootLayout() {
  return (
    <ClerkProvider
      publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY}
      tokenCache={tokenCache}
    >

      <SafeAreaView style={{ flex: 1, backgroundColor:COLORS.background }}>
      <Slot />
      </SafeAreaView>
    </ClerkProvider>
  );
}

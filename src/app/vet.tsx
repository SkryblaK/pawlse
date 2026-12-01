import DogCards from "@/components/dogCards";
import PageHeader from "@/components/header";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VetsOverview() {
  return (
    <ThemedView>
      <SafeAreaView style={style.safeAreaView}>
        {/*  */}
        <PageHeader />
        {/* Actual Page */}
        <ScrollView className="px-4">
          <ThemedView className="pt-2 border-b border-[#d56f4b] pb-2 mb-2">
            <ThemedText type="title">Vets Overview</ThemedText>
            <ThemedText>
              Each dog keeps its own record. Switch between them any time.
            </ThemedText>
          </ThemedView>
          <ThemedView className="flex gap-6">{/*  */}</ThemedView>

          {/* App Contents */}
          <ThemedView>
            <ThemedText className="flex min-h-dvh items-center justify-center font-bold text-2xl">
              This is the actual App
            </ThemedText>
          </ThemedView>
          <DogCards />
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const style = StyleSheet.create({
  safeAreaView: {
    paddingBottom: 90,
  },
  test: {
    backgroundColor: "#d06139",
  },
});

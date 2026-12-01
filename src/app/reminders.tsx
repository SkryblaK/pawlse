import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RemindersPage() {
  return (
    <ThemedView>
      <SafeAreaView className="px-4">
        <ThemedView>
          <ThemedText type="title">Never Miss a Thing</ThemedText>
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

import { useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { ThemedView } from "./themed-view";

export default function PageHeader() {
  const [isSynced, setIsSynced] = useState(false);
  return (
    <ThemedView
      style={styles.container}
      className="flex items-center justify-center w-full"
    >
      <ThemedView style={styles.header}>
        <View style={styles.headerLogo}>
          <Image
            style={{ width: 25, height: 25 }}
            source={require("@/assets/icons/paw.png")}
          />
        </View>
        <View style={styles.headerName}>
          <Text className="font-bold text-xl text-[#d06139]">Canine Care</Text>
        </View>
        <View style={styles.headerUser}>
          <View style={styles.headerCombined}>
            {isSynced ? (
              <View style={styles.syncBadge} className="hidde">
                <Text onPress={() => setIsSynced(false)}>Synced</Text>
              </View>
            ) : (
              <View style={styles.syncBadgeOff} className="hidde">
                <Text onPress={() => setIsSynced(true)}>Not</Text>
              </View>
            )}
            <Image
              style={{ width: 25, height: 25 }}
              source={require("@/assets/icons/user.png")}
            />
          </View>
        </View>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    // borderBottomWidth: 2,
    // borderBottomColor: "#d06139", // ? The brown color
    // borderBottomColor: "#ece6de",
  },
  header: {
    width: "90%",
    borderRadius: 50,
    paddingInline: 18,
    // backgroundColor: "#d06139",
    borderColor: "#d06139",
    borderWidth: 1,
    paddingBlock: 12,
    display: "flex",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    color: "#ffffff",
  },
  headerLogo: { width: "30%", alignItems: "flex-start" },
  headerName: { width: "40%", alignItems: "center" },
  headerUser: {
    width: "30%",
    alignItems: "flex-end",
  },
  headerCombined: {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
  },
  logo: {
    width: 25,
    height: 25,
  },
  syncBadge: {
    backgroundColor: "#d06139",
    padding: 4,
    paddingInline: 8,
    borderRadius: 25,
  },
  syncBadgeOff: {
    backgroundColor: "#000",
    color: "#fff",
    padding: 4,
    paddingInline: 8,
    borderRadius: 25,
  },
});

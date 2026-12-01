import { Dogs } from "@/assets/data/dummyData";
import PageHeader from "@/components/header";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Fonts } from "@/constants/theme";
import { Image } from "expo-image";
import { ChevronRight } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DogsPage() {
  return (
    <ThemedView>
      <SafeAreaView style={style.safeAreaView}>
        {/*  */}
        <PageHeader />
        {/* Actual Page */}
        <ScrollView className="px-4">
          <ThemedView className="pt-2 border-b border-[#d56f4b] pb-2 mb-2">
            <ThemedText type="smallBold">HOUSEHOLD</ThemedText>
            <ThemedText type="pageTitle">Your Dogs</ThemedText>
            <ThemedText>
              Each dog keeps its own record. Switch between them any time.
            </ThemedText>
          </ThemedView>
          <ThemedView className="flex gap-6">{/*  */}</ThemedView>

          {/* Buttons + Actions */}
          <ThemedView>
            <Pressable>
              <ThemedView style={style.buttonAdd}>
                <ThemedText style={style.buttonAddText}>+</ThemedText>
                <ThemedText style={style.buttonAddText}>Add Dog</ThemedText>
              </ThemedView>
            </Pressable>
          </ThemedView>

          <ThemedView style={style.dogCards}>
            {Dogs.map((dog, index) => {
              return (
                <ThemedView style={style.dogCard} key={index}>
                  <ThemedView style={style.cardImageContainer}>
                    <Image
                      source={require("@/assets/icons/paw.png")}
                      style={style.cardImage}
                    />
                  </ThemedView>
                  <ThemedView className="bg-white">
                    <ThemedText style={style.dogName}>{dog.name}</ThemedText>
                    <ThemedView style={style.dogInfoBottom}>
                      <ThemedText style={style.dogBreed}>
                        {dog.breed} -{" "}
                      </ThemedText>
                      <ThemedText style={style.dogBreed}>01</ThemedText>
                    </ThemedView>
                  </ThemedView>
                  <ThemedView>
                    <ThemedText style={style.dogInfoBadgeData}>
                      {dog.weight}
                    </ThemedText>
                    <ThemedText style={style.dogInfoBadge}>WEIGHT</ThemedText>
                  </ThemedView>
                  <ThemedView>
                    <ThemedText>
                      {/* <Camera /> */}
                      {/* <ChevronRight size={24} color="#007ACC" /> */}
                      <ChevronRight size={24} color="#d56f4b" />
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
              );
            })}
          </ThemedView>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const style = StyleSheet.create({
  safeAreaView: {
    paddingBottom: 90,
    marginBlock: 12,
  },
  buttonAdd: {
    backgroundColor: "#d56f4b",
    paddingBlock: 12,
    borderRadius: 12,
    maxWidth: "35%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingInline: 24,
    marginBlock: 24,
  },
  buttonAddText: {
    fontFamily: Fonts.rounded,
    color: "#ffffff",
    fontWeight: 800,
  },
  dogCards: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d56f4b50",
    padding: 18,
    borderRadius: 24,
  },
  dogCard: {
    display: "flex",
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d56f4b50",
    padding: 18,
    borderRadius: 24,
  },
  cardImageContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: 48,
    width: 48,
    borderRadius: 12,
  },
  cardImage: {
    height: 18,
    width: 18,
  },
  dogName: {
    fontWeight: 700,
    fontSize: 20,
  },
  dogBreed: {
    fontWeight: 700,
    fontSize: 14,
  },
  dogInfoBottom: {
    fontSize: 12,
    display: "flex",
    flexDirection: "row",
  },
  dogInfoBadgeData: {
    fontWeight: 700,
    textAlign: "center",
  },
  dogInfoBadge: {
    fontSize: 12,
    fontWeight: 400,
  },
});

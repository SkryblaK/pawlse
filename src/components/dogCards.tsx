import { Dogs } from "@/assets/data/dummyData";
import { getDogsAge } from "@/constants/functions";
import { Image } from "expo-image";
import { ChevronRight } from "lucide-react-native";
import { Pressable, StyleSheet } from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

function Navigate(id: String) {
  console.log("Navigated Successfully");
}

function parseDate(date: Date) {
  const age = getDogsAge(date);

  return (
    <ThemedText>
      {age.years} Years, {age.months} months, {age.totalDaysRemainder}{" "}
    </ThemedText>
  );
}

export default function DogCards() {
  return (
    <ThemedView style={style.dogCards}>
      {Dogs.map((dog, index) => {
        return (
          <Pressable onClick={() => Navigate(dog.id)} key={index}>
            <ThemedView style={style.dogCard}>
              <ThemedView style={style.cardImageContainer}>
                <Image
                  source={require("@/assets/icons/paw.png")}
                  style={style.cardImage}
                />
              </ThemedView>
              <ThemedView className="bg-white">
                <ThemedText style={style.dogName}>{dog.name}</ThemedText>
                <ThemedView style={style.dogInfoBottom}>
                  <ThemedText style={style.dogBreed}>{dog.breed} - </ThemedText>
                  <ThemedText style={style.dogBreed}>
                    {parseDate(dog.birth)}
                  </ThemedText>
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
          </Pressable>
        );
      })}
    </ThemedView>
  );
}

const style = StyleSheet.create({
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

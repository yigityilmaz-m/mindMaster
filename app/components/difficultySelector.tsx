import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Difficulty } from "../constants/types";
interface ChildProps {
  difficulty: Difficulty;
  setDifficulty: React.Dispatch<React.SetStateAction<Difficulty>>;
}

export const DifficultySelector: React.FC<ChildProps> = ({
  difficulty,
  setDifficulty,
}) => {
  const styles = conditionalStyle(difficulty);
  return (
    <>
      <ThemedText type="subtitle">Select Difficulty</ThemedText>
      <ThemedView style={styles.difficultyContainer}>
        {(["easy", "medium", "hard"] as Difficulty[]).map(
          (diff: Difficulty) => (
            <TouchableOpacity
              key={diff}
              style={[
                styles.difficultyButton,
                difficulty === diff && styles.difficultyButtonActive,
              ]}
              onPress={() => setDifficulty(diff)}
            >
              <Text
                style={[
                  styles.difficultyText,
                  difficulty === diff && styles.difficultyTextActive,
                ]}
              >
                {diff}
              </Text>
            </TouchableOpacity>
          )
        )}
      </ThemedView>
    </>
  );
};

const conditionalStyle = (difficulty: Difficulty) =>
  StyleSheet.create({
    difficultyContainer: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-around",
      marginBottom: 10,
    },
    difficultyButton: {
      paddingHorizontal: 20,
      paddingVertical: 15,
      borderRadius: 10,
      backgroundColor: "#e0e0e0",
    },
    difficultyButtonActive: {
      backgroundColor:
        difficulty === "easy"
          ? "green"
          : difficulty === "medium"
          ? "orange"
          : "red",
    },
    difficultyText: {
      color: "#666",
      fontWeight: "bold",
      textTransform: "capitalize",
    },
    difficultyTextActive: {
      color: "#fff",
    },
  });

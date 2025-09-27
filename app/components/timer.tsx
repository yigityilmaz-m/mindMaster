import { GameState } from "@/app/constants/types";
import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const Timer = ({
  totalTime,
  currentTime,
  gameState,
  textRecall,
  textMemorize,
}: {
  totalTime: number;
  currentTime: number;
  gameState: GameState;
  textRecall: string;
  textMemorize: string;
}) => {
  const progress = useSharedValue(1);

  useEffect(() => {
    progress.value = 1;
  }, [gameState]);

  useEffect(() => {
    // Calculate progress based on current time
    const newProgress = currentTime / totalTime;
    progress.value = withTiming(newProgress, {
      duration: 1000, // Smooth animation duration
      easing: Easing.linear,
    });
  }, [currentTime, totalTime]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${progress.value * 100}%`,
    };
  });

  return (
    <View
      style={{
        height: 20,
        width: "80%",
        backgroundColor: "#a0a0a0",
        borderRadius: 10,
      }}
    >
      <Animated.View
        style={[
          {
            position: "absolute",
            height: 20,
            backgroundColor: "#5f665c",
            borderRadius: 10,
          },
          animatedStyle,
        ]}
      ></Animated.View>
      {gameState === "memorize" && (
        <Text style={styles.timer}>
          {textMemorize} {currentTime}s
        </Text>
      )}
      {gameState === "recall" && (
        <Text style={styles.timer}>
          {textRecall} {currentTime}s
        </Text>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  timer: {
    fontSize: 16,
    textAlign: "center",
    textAlignVertical: "center",
    fontWeight: "bold",
    color: "#fff",
  },
});
export default Timer;

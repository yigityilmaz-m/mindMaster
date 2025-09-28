import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

const BackButton = () => {
  const router = useRouter();
  return (
    <View style={styles.button}>
      <MaterialCommunityIcons
        name="chevron-left-circle-outline"
        size={40}
        color="#e8e8e8"
        onPress={() => {
          if (router.canGoBack()) {
            router.back();
          }
        }}
      />
    </View>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  button: {
    zIndex: 99,
    position: "absolute",
    top: 60,
    left: 20,
  },
});

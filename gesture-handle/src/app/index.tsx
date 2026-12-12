
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

export default function LongPressExample() {
  const [message, setMessage] = useState("Hold the card");

  const longPress = Gesture.LongPress()
    .minDuration(800)
    .onStart(() => {
      setMessage("Long Press Detected!");
    });

  return (
    <View style={styles.container}>
      <GestureDetector gesture={longPress}>
        <View style={styles.card}>
          <Text style={styles.text}>Hold Me</Text>
        </View>
      </GestureDetector>

      <Text style={styles.result}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: { backgroundColor: "#9333ea", padding: 40, borderRadius: 15 },
  text: { color: "white", fontSize: 20 },
  result: { marginTop: 20, fontSize: 18 },
});

import { StyleSheet, Text, View } from "react-native";

export default function Order() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Produto</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 22,
  },
});

import { StyleSheet, Text, View } from "react-native";

export default function Configs() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Configurações</Text>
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

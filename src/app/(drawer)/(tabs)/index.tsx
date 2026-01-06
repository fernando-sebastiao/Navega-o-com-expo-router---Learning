import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Products() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Lista de Produtos</Text>
      <TouchableOpacity onPress={() => router.navigate("/product/19")}>
        <Text>Abrir Produto</Text>
      </TouchableOpacity>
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

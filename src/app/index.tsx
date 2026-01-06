import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  function signUp() {
    router.navigate("/sign-up");
  }
  function signIn() {
    router.navigate("/(drawer)");
  }
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={signIn} style={styles.button}>
        <Text style={styles.label}>Entrar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={signUp} style={styles.button}>
        <Text style={styles.label}>Criar Conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  label: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
    color: "white",
  },
  button: {
    paddingHorizontal: 30,
    backgroundColor: "black",
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
});

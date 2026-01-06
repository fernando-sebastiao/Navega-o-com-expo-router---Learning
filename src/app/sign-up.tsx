import { router } from "expo-router";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SignUp() {
  function back() {
    if (!router.canGoBack()) {
      return Alert.alert("Erro", "Não pode voltar");
    }
    return router.back();
  }
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={back}>
        <Text onPress={back} style={styles.title}>
          Voltar
        </Text>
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
  title: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 22,
  },
});

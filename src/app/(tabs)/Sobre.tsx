import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Sobre() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre o App</Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Nome do App</Text>
        <Text style={styles.value}>Carros</Text>

        <Text style={styles.label}>Número da Versão</Text>
        <Text style={styles.value}>1.0.0</Text>

        <Text style={styles.label}>Data da Versão</Text>
        <Text style={styles.value}>03/12/2026</Text>

        <Text style={styles.label}>Desenvolvido por</Text>
        <Text style={styles.value}>Francisco Porto</Text>
      </View>

      <Text style={styles.footer}>Made using Expo & React Native</Text>

      <View style={styles.buttonContainer}>
        <Button
          title="Voltar ao Início"
          color="#e94560"
          onPress={() => router.back()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a2e",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 32,
  },
  infoBox: {
    backgroundColor: "#16213e",
    borderRadius: 16,
    padding: 24,
    width: "100%",
    maxWidth: 340,
  },
  label: {
    fontSize: 14,
    color: "#a0a0a0",
    marginTop: 12,
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    color: "#ffffff",
    fontWeight: "600",
  },
  footer: {
    marginTop: 40,
    fontSize: 14,
    color: "#888",
  },
  buttonContainer: {
    marginTop: 28,
    marginBottom: 30,
    width: "70%",
  },
});

import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const router = useRouter();
  const [nome, setNome] = useState("");

  const handleContinuar = () => {
    if (!nome.trim()) {
      Alert.alert("Atenção", "Por favor, digite seu nome.");
      return;
    }
    router.push({
      pathname: "/boasVindas",
      params: { nome: nome.trim() },
    });
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/disney-pixar-cars-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Boas Vindas à Trilogia Carros!</Text>
      <Text style={styles.subtitle}>Bem-vindo(a), Corredor(a)!</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Seu nome"
          placeholderTextColor="#9ca3af"
          value={nome}
          onChangeText={setNome}
          autoCapitalize="words"
        />

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleContinuar}
        >
          <Text style={styles.primaryButtonText}>Continuar</Text>
        </TouchableOpacity>

        <View style={styles.spacer} />

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.navigate("/Detalhes")}
        >
          <Text style={styles.secondaryButtonText}>Detalhes dos Filmes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.navigate("/Sobre")}
        >
          <Text style={styles.secondaryButtonText}>Sobre o App</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryButton, { marginTop: 12 }]}
          onPress={() => router.push("/selecionarProduto")}
        >
          <Text style={styles.secondaryButtonText}>Fazer Orçamento</Text>
        </TouchableOpacity>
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
  logo: {
    width: 280,
    height: 140,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 17,
    color: "#d1d5db",
    marginBottom: 32,
    textAlign: "center",
  },
  form: {
    width: "100%",
    maxWidth: 340,
  },
  input: {
    width: "100%",
    height: 52,
    borderWidth: 1.5,
    borderColor: "#e94560",
    borderRadius: 10,
    paddingHorizontal: 16,
    marginBottom: 16,
    color: "#ffffff",
    backgroundColor: "#16213e",
    fontSize: 16,
  },
  primaryButton: {
    backgroundColor: "#e94560",
    height: 52,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "bold",
  },
  secondaryButton: {
    marginTop: 12,
    height: 48,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#e94560",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  secondaryButtonText: {
    color: "#e94560",
    fontSize: 16,
    fontWeight: "600",
  },
  spacer: {
    height: 20,
  },
});

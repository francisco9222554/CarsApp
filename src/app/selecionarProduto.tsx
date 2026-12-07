import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type Produto = {
  nome: string;
  preco: number;
};

const produtos: Produto[] = [
  { nome: "Carros", preco: 60.9 },
  { nome: "Carros 2", preco: 55.9 },
  { nome: "Carros 3", preco: 45.9 },
];

export default function SelecaoProduto() {
  const router = useRouter();
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(
    null,
  );
  const [quantidade, setQuantidade] = useState("");

  const handleCalcular = () => {
    if (!produtoSelecionado) {
      Alert.alert("Atenção", "Selecione um produto.");
      return;
    }
    const qty = parseInt(quantidade, 10);
    if (isNaN(qty) || qty <= 0) {
      Alert.alert("Atenção", "Informe uma quantidade válida (maior que 0).");
      return;
    }

    router.push({
      pathname: "/orcamentoProduto",
      params: {
        produto: JSON.stringify(produtoSelecionado),
        quantidade: String(qty),
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Orçamento</Text>
      <Text style={styles.subtitle}>Selecione um produto:</Text>

      {produtos.map((prod, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.produtoItem,
            produtoSelecionado?.nome === prod.nome && styles.selecionado,
          ]}
          onPress={() => setProdutoSelecionado(prod)}
        >
          <Text style={styles.produtoTexto}>
            {prod.nome} — R$ {prod.preco.toFixed(2)}
          </Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Quantidade:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 2"
        placeholderTextColor="#9ca3af"
        value={quantidade}
        onChangeText={setQuantidade}
        keyboardType="number-pad"
      />

      <TouchableOpacity style={styles.primaryButton} onPress={handleCalcular}>
        <Text style={styles.primaryButtonText}>Calcular Total</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a2e",
    padding: 24,
    paddingTop: 50,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#e94560",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 17,
    marginBottom: 20,
    color: "#d1d5db",
    textAlign: "center",
  },
  produtoItem: {
    padding: 16,
    marginVertical: 6,
    backgroundColor: "#16213e",
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#333",
  },
  selecionado: {
    borderColor: "#e94560",
    backgroundColor: "#2a0a14",
  },
  produtoTexto: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "500",
  },
  label: {
    fontSize: 16,
    color: "#d1d5db",
    marginTop: 24,
    marginBottom: 8,
  },
  input: {
    width: "100%",
    height: 52,
    borderWidth: 1.5,
    borderColor: "#e94560",
    borderRadius: 10,
    paddingHorizontal: 16,
    marginBottom: 24,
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
  backButton: {
    marginTop: 16,
    height: 48,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#e94560",
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonText: {
    color: "#e94560",
    fontSize: 16,
    fontWeight: "600",
  },
});

import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Produto = {
  nome: string;
  preco: number;
};

export default function ResumoOrcamento() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    produto: string;
    quantidade: string;
  }>();

  let produto: Produto | null = null;
  let quantidade = 0;
  let total = 0;

  try {
    if (params.produto) {
      produto = JSON.parse(params.produto) as Produto;
    }
    quantidade = Number(params.quantidade) || 0;
    if (produto && quantidade > 0) {
      total = produto.preco * quantidade;
    }
  } catch (e) {}

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resumo do Orçamento</Text>

      {produto ? (
        <View style={styles.card}>
          <Text style={styles.info}>Produto</Text>
          <Text style={styles.value}>{produto.nome}</Text>

          <Text style={styles.info}>Preço unitário</Text>
          <Text style={styles.value}>R$ {produto.preco.toFixed(2)}</Text>

          <Text style={styles.info}>Quantidade</Text>
          <Text style={styles.value}>{quantidade}</Text>

          <View style={styles.divider} />

          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.total}>R$ {total.toFixed(2)}</Text>
        </View>
      ) : (
        <Text style={styles.error}>Não foi possível carregar o produto.</Text>
      )}

      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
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
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#e94560",
    textAlign: "center",
  },
  card: {
    backgroundColor: "#16213e",
    borderRadius: 16,
    padding: 24,
    width: "100%",
    maxWidth: 340,
    marginBottom: 30,
  },
  info: {
    fontSize: 14,
    color: "#9ca3af",
    marginTop: 12,
    marginBottom: 2,
  },
  value: {
    fontSize: 18,
    color: "#ffffff",
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#333",
    marginVertical: 20,
  },
  totalLabel: {
    fontSize: 14,
    color: "#9ca3af",
    marginBottom: 4,
  },
  total: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#e94560",
  },
  error: {
    fontSize: 18,
    color: "#e94560",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#e94560",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

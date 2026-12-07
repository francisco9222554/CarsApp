import { router } from "expo-router";
import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Detalhes() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("@/assets/images/Poster.jpg")}
        style={styles.poster}
        resizeMode="cover"
      />

      <Text style={styles.title}>Carros (2006)</Text>

      <Text style={styles.summary}>
        Acompanha Relâmpago McQueen, um carro de corrida novato, veloz e
        arrogante que sonha em vencer a Copa Pistão sozinho e conquistar o
        patrocínio da Dinoco. A caminho da corrida decisiva na Califórnia, ele
        acaba se perdendo e vai parar em Radiator Springs, uma cidadezinha
        pacata na Rota 66 onde estraga o asfalto e é obrigado a cumprir serviço
        comunitário consertando a rua.
      </Text>

      <Text style={styles.summary}>
        • Direção: John Lasseter, com codireção de Joe Ranft. • Direção de
        dublagem (Brasil): Garcia Júnior, no estúdio Delart (Rio de Janeiro). •
        Estúdio e lançamento: Produzido pela Pixar Animation Studios para a Walt
        Disney Pictures, lançado em 2006 (30 de junho de 2006 no Brasil).
      </Text>

      <Image
        source={require("@/assets/images/Carros_2_Pôster.jpg")}
        style={styles.poster}
        resizeMode="cover"
      />

      <Text style={styles.title}>Carros 2 (2011)</Text>

      <Text style={styles.summary}>
        Após vencer sua quarta Copa Pistão, o piloto Relâmpago McQueen viaja com
        seu melhor amigo, o guincho Mate, para competir no inaugural Grand Prix
        Mundial, realizado em países do Japão e da Europa para promover o
        biocombustível Allinol. Enquanto McQueen encara nas pistas o rival
        italiano Francesco Bernoulli, Mate é confundido com um espião secreto
        americano e entra em uma trama cheia de ação ao lado dos agentes Finn
        McMissile e Holley Caixadibrita para impedir um plano de sabotagem
        liderado pelo Professor Z.
      </Text>

      <Text style={styles.summary}>
        • Diretor principal: John Lasseter (também coautor da história) •
        Codiretor: Brad Lewis (também coautor da história) • Produção: Denise
        Ream (pela Pixar Animation Studios e Walt Disney Pictures)
      </Text>

      <Image
        source={require("@/assets/images/Carros3_Pôster.jpg")}
        style={styles.poster}
        resizeMode="cover"
      />

      <Text style={styles.title}>Carros 3 (2017)</Text>

      <Text style={styles.summary}>
        Surpreendido pelo avanço de corredores mais jovens e tecnologicamente
        superiores, Relâmpago McQueen é empurrado para fora do seu ritmo
        habitual e sofre um acidente grave ao tentar levar seu carro ao limite.
        Para tentar retornar às pistas e provar que ainda tem espaço no esporte,
        ele conta com a ajuda da jovem treinadora Cruz Ramirez e busca
        inspiração na memória de Doc Hudson até chegar à grande prova da Copa
        Pistão.
      </Text>

      <Text style={styles.summary}>
        • Diretor: Brian Fee (que também trabalhou no storyboard do primeiro
        Carros e na história do terceiro filme). • Direção de dublagem (Brasil):
        Rodrigo Andreatto, pela TV Group Digital. • Produção: Kevin Reher.
      </Text>

      <View style={styles.buttonContainer}>
        <Button
          title="Voltar ao Início"
          color="#e94560"
          onPress={() => router.back()}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#1a1a2e",
    padding: 20,
    alignItems: "center",
  },
  poster: {
    width: 260,
    height: 380,
    borderRadius: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 16,
    textAlign: "center",
  },
  summary: {
    fontSize: 16,
    color: "#e0e0e0",
    lineHeight: 24,
    textAlign: "justify",
    marginBottom: 12,
  },
  buttonContainer: {
    marginTop: 28,
    marginBottom: 30,
    width: "70%",
  },
});

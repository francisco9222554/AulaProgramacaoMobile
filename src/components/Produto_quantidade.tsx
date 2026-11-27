import { useState } from "react";
import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type resumoPedido = {
  nome: String;
  preco: String;
  quantidade: number;
};

function Pedido(props: resumoPedido) {
  function Calcular() {
    const preco = Number(props.preco.replace(".", "").replace(",", "."));

    return (preco * props.quantidade).toFixed(2).replace(".", ",");
  }

  return (
    <View style={styles.pedido}>
      <Text>{props.nome}</Text>
      <Text>{props.preco}</Text>
      <Text>{props.quantidade}</Text>
      <Text>Valor Total: R$ {Calcular()}</Text>
    </View>
  );
}

export default function Produto_quantidade() {
  const [pedido, setPedido] = useState(1);
  const [mensagem, setMensagem] = useState("Toque em um botão.");

  // A função é passada ao onPress; não use onPress={incrementar()}, pois executaria na renderização.
  function incrementar() {
    setPedido((anterior) => anterior + 1);
  }

  function decrementar() {
    setPedido((anterior) => anterior - 1);
  }

  return (
    <ScrollView contentContainerStyle={styles.conteudo}>
      <Image
        source={require("@/assets/images/iPhone 18 Pro Max.jpg")}
        style={styles.logo}
      />
      <Pedido
        nome="iPhone 18 Pro Max 256GB"
        preco="11.699,10"
        quantidade={pedido}
      />

      <View style={styles.espaco}>
        <Button
          title="Aumentar"
          onPress={incrementar}
          color="#1d4ed8"
          accessibilityLabel="Adicionar um ao contador"
        />
      </View>
      <View style={styles.espaco}>
        <Button
          title="Diminuir"
          disabled={pedido === 1}
          onPress={decrementar}
        />
      </View>

      <View style={styles.espaco}>
        <Button
          title="Comprar"
          color="#15b600"
          accessibilityLabel="Adicionar um ao contador"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  conteudo: { padding: 20 },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  texto: { fontSize: 18, marginVertical: 12 },
  espaco: { marginBottom: 16 },
  pedido: {},
  logo: { width: 130, height: 160 },
});

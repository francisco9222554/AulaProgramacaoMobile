import { useState } from "react";
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";

type ContadorProps = {
  titulo: string;
  quantidade: number;
};

function Contador(props: ContadorProps) {
  return (
    <View style={styles.contador}>
      <Text>{props.titulo}</Text>
      <Text>{props.quantidade}</Text>
    </View>
  );
}

export default function Atividade1() {
  const [contador, setContador] = useState(0);
  const [mensagem, setMensagem] = useState("Toque em um botão.");

  function incrementar() {
    setContador((anterior) => {
      const novoValor = anterior + 1;
      setMensagem("Toque em um botão.");
      return novoValor;
    });
  }

  function decrementar() {
    setContador((anterior) => {
      const novoValor = anterior - 1;

      if (novoValor === 0) {
        setMensagem("turma lotada");
      } else {
        setMensagem("Vaga reservada!");
      }

      return novoValor;
    });
  }

  return (
    <ScrollView contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>RESERVA DE VAGAS</Text>

      <Contador titulo="Quantidade de vagas" quantidade={contador} />

      <Text style={styles.texto}>{mensagem}</Text>

      <View style={styles.espaco}>
        <Button
          title="Liberar vaga"
          disabled={contador === 5}
          onPress={incrementar}
          color="#15b600"
          accessibilityLabel="Adicionar um ao contador"
        />
      </View>

      <View style={styles.espaco}>
        <Button
          title="Reservar vaga"
          disabled={contador === 0}
          onPress={decrementar}
          color="#c62828"
          accessibilityLabel="Remover um do contador"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  conteudo: {
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  texto: {
    fontSize: 18,
    marginVertical: 12,
    fontWeight: "500",
  },
  espaco: {
    marginBottom: 16,
  },
  contador: {
    marginBottom: 8,
  },
});

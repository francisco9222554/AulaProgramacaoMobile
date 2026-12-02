import { useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type Item = {
  id: string;
  nome: string;
};

export default function ListaCompras() {
  const [texto, setTexto] = useState("");
  const [itens, setItens] = useState<Item[]>([]);

  function adicionarItem() {
    const nomeLimpo = texto.trim();

    if (nomeLimpo === "") {
      return;
    }

    const novoItem: Item = {
      id: Date.now().toString(),
      nome: nomeLimpo,
    };

    setItens((prev) => [...prev, novoItem]);
    setTexto(""); // limpa o campo
  }

  function removerItem(id: string) {
    setItens((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Compras</Text>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Digite um item..."
          value={texto}
          onChangeText={setTexto}
          onSubmitEditing={adicionarItem}
        />
        <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarItem}>
          <Text style={styles.textoBotao}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={itens}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.nomeItem}>{item.nome}</Text>
            <TouchableOpacity
              style={styles.botaoRemover}
              onPress={() => removerItem(item.id)}
            >
              <Text style={styles.textoRemover}>Remover</Text>
            </TouchableOpacity>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separador} />}
        ListEmptyComponent={() => (
          <View style={styles.vazio}>
            <Text style={styles.textoVazio}>Nenhum item na lista</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
    color: "#130074",
  },
  inputArea: {
    flexDirection: "row",
    marginBottom: 16,
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  botaoAdicionar: {
    backgroundColor: "#130074",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: 8,
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  nomeItem: {
    fontSize: 16,
    flex: 1,
  },
  botaoRemover: {
    backgroundColor: "#e74c3c",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  textoRemover: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  separador: {
    height: 8,
  },
  vazio: {
    marginTop: 40,
    alignItems: "center",
  },
  textoVazio: {
    fontSize: 16,
    color: "#888",
  },
});

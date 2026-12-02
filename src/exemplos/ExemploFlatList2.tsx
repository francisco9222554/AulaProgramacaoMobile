import { FlatList, StyleSheet, Text, View } from "react-native";

type Produto = {
  nome: string;
  preco: number;
};

export default function ExemploFlatList2() {
  const listaProdutos: Produto[] = [
    { nome: "Água Cristal", preco: 3.5 },
    { nome: "Coca Cola 2L", preco: 14.99 },
    { nome: "Batatinha Chips 140g", preco: 7.9 },
    { nome: "Trento Bites", preco: 8.9 },
    { nome: "Tomate KG", preco: 21.9 },
  ];

  return (
    <FlatList
      style={styles.lista}
      data={listaProdutos}
      renderItem={(item) => {
        return (
          <View style={styles.card}>
            <Text style={styles.texto}>Nome: {item.item.nome}</Text>
            <Text style={styles.texto}>Nome: {item.item.preco.toFixed(2)}</Text>
          </View>
        );
      }}
      ListHeaderComponent={() => {
        return (
          <View>
            <Text style={styles.titulo}>Lista de Produtos</Text>
          </View>
        );
      }}
      ListFooterComponent={() => {
        return (
          <View>
            <Text>{listaProdutos.length} produto(s)</Text>
          </View>
        );
      }}
      ItemSeparatorComponent={() => {
        return <View style={styles.separador}></View>;
      }}
    />
  );
}

const styles = StyleSheet.create({
  lista: {
    height: 100,
  },
  card: {
    borderWidth: 2,
    borderRadius: 5,
    padding: 5,
  },
  texto: {
    fontSize: 20,
  },
  titulo: {
    fontSize: 30,
    color: "#130074",
  },
  separador: {
    borderWidth: 2,
    borderColor: "red",
    margin: 5,
  },
});

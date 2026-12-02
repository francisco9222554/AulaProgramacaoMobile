import { useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";

type Produto = {
  nome: string;
  preco: number;
};

export default function ExemploFlatList3() {
  const listaProdutos: Produto[] = [
    { nome: "Água Cristal", preco: 3.5 },
    { nome: "Coca Cola 2L", preco: 14.99 },
    { nome: "Batatinha Chips 140g", preco: 7.9 },
    { nome: "Trento Bites", preco: 8.9 },
    { nome: "Tomate KG", preco: 21.9 },
  ];

  const [listaNova, setListaNova] = useState<Produto[]>(listaProdutos);

  function adicionarProduto() {
    const produto: Produto = {
      nome: "Abacaxi",
      preco: 6.49,
    };

    //ADIÇÃO DE ITENS POR PUSH E REMOÇÃO POR POP
    //NÃO FUNCIONA PARA ARRAY STATE
    //let listaQualquer: string[] = ["bola", "casa", "lápis"];
    //listaQualquer.push("controle");

    setListaNova((anterior) => [...anterior, produto]);
  }

  function removerUltimo() {
    const ultimo = listaNova[listaNova.length - 1];

    const listaSemUltimo = listaNova.filter((item) => item !== ultimo);
    setListaNova(listaSemUltimo);
  }

  function removerProduto(prod: Produto) {
    const lista = listaNova.filter((item) => item !== prod);
    setListaNova(lista);
  }

  return (
    <FlatList
      style={styles.lista}
      data={listaNova}
      renderItem={(item) => {
        return (
          <View style={styles.card}>
            <View>
              <Text style={styles.texto}>Nome: {item.item.nome}</Text>
              <Text style={styles.texto}>
                Nome: {item.item.preco.toFixed(2)}
              </Text>
            </View>

            <View style={{ justifyContent: "center" }}>
              <Button
                title={"🗑️"}
                color={"red"}
                onPress={() => {
                  removerProduto(item.item);
                }}
              />
            </View>
          </View>
        );
      }}
      ListHeaderComponent={() => {
        return (
          <View>
            <Text style={styles.titulo}>Lista de Produtos</Text>
            <Button title="Adicionar Produto" onPress={adicionarProduto} />

            <Button
              title="Remover Último"
              color="red"
              onPress={removerUltimo}
            />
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
      ListEmptyComponent={() => {
        return <Text style={styles.texto}>Lista está vázia</Text>;
      }}
      //COMANDO PARA DEIXAR A LISTA NA HORIZONTAL
      //horizontal={true}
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
    flexDirection: "row",
    justifyContent: "space-between",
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

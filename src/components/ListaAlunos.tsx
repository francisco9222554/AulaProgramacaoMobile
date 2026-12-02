import { FlatList, StyleSheet, Text, View } from "react-native";

type Aluno = {
  id: string;
  nome: string;
  idade: number;
};

export default function ListaAlunos() {
  const listaAlunos: Aluno[] = [
    { id: "1", nome: "Ana Souza", idade: 19 },
    { id: "2", nome: "Bruno Oliveira", idade: 21 },
    { id: "3", nome: "Carla Mendes", idade: 20 },
    { id: "4", nome: "Diego Santos", idade: 22 },
    { id: "5", nome: "Elena Costa", idade: 18 },
    { id: "6", nome: "Felipe Rocha", idade: 23 },
  ];

  return (
    <FlatList
      style={styles.lista}
      data={listaAlunos}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.texto}>Nome: {item.nome}</Text>
          <Text style={styles.texto}>Idade: {item.idade}</Text>
        </View>
      )}
      ListHeaderComponent={() => (
        <View>
          <Text style={styles.titulo}>Lista de Alunos</Text>
        </View>
      )}
      ListFooterComponent={() => (
        <View>
          <Text style={styles.rodape}>{listaAlunos.length} aluno(s)</Text>
        </View>
      )}
      ItemSeparatorComponent={() => <View style={styles.separador} />}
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
    fontSize: 28,
    fontWeight: "bold",
    color: "#130074",
    marginBottom: 12,
    textAlign: "center",
  },
  rodape: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
    fontWeight: "600",
  },
  separador: {
    borderWidth: 2,
    borderColor: "blue",
    margin: 6,
  },
});

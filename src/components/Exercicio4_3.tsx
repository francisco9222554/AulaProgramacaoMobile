import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function Exercicio4_3() {
  const [mostrarDetalhes, setMostrarDetalhes] = useState(false);

  const nomeProduto = "Sony PlayStation 5 Edição Digital 825GB 1 Controle";
  const descricao =
    "Prepare-se para uma revolução em sua forma de jogar com o Sony PS5 Edição Digital. Equipado com um poderoso armazenamento SSD de 825GB, o console oferece tempos de carregamento ultrarrápidos, eliminando esperas e mantendo você na ação. Acompanhado do controle sem fio DualSense, sinta cada detalhe dos seus jogos através da resposta tátil imersiva e dos gatilhos adaptáveis dinâmicos, que simulam a tensão e o impacto de cada movimento. Com um design elegante em branco, o PS5 não é apenas um console, mas o centro da sua diversão. A jornada pela nova geração de entretenimento começa aqui. INFORMAÇÃO IMPORTANTE SOBRE ARMAZENAMENTO: Espaço Total do SSD: 825 GB. Espaço Livre Disponível para Jogos: Aproximadamente 667 GB (parte da memória é reservada para o sistema operacional garantir a ultra velocidade). Atenção: Este modelo NÃO é a versão slim de 1TB.";

  return (
    <View>
      <Text>{nomeProduto}</Text>

      <Button
        title={mostrarDetalhes ? "Ocultar detalhes" : "Mostrar detalhes"}
        onPress={() => setMostrarDetalhes((anterior) => !anterior)}
      />

      {mostrarDetalhes && <Text>{descricao}</Text>}
    </View>
  );
}

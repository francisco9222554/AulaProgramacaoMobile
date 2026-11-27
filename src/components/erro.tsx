import { Alert, Button, Text, View } from "react-native";

function TelaInicial() {
  return (
    <View>
      <Text>Tela inicial</Text>

      <Button title="Entrar" onPress={() => Alert.alert("Entrando...")} />
    </View>
  );
}

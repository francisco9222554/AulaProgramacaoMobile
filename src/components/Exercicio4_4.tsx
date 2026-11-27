import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function Exercicio4_4() {
  const [email, setEmail] = useState("");
  const [valido, setValido] = useState<boolean | null>(null);

  function validar() {
    if (email.trim() === "" || !email.includes("@")) {
      setValido(false);
    } else {
      setValido(true);
    }
  }

  return (
    <View>
      <TextInput
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{
          borderWidth: 1,
          borderColor: valido === false ? "red" : "gray",
          padding: 10,
          marginBottom: 10,
        }}
      />

      <Button title="Validar" onPress={validar} />

      {valido === false && <Text>Digite um e-mail válido</Text>}
      {valido === true && <Text>E-mail aceito</Text>}
    </View>
  );
}

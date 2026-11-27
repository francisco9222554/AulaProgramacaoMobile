import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function TelaCadastro() {
  const [nome, setNome] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [senha, setSenha] = useState<string>("");
  const [confirmaSenha, setConfirmaSenha] = useState<string>("");
  const [mostrarSenha, setMostrarSenha] = useState<boolean>(false);
  const [mensagem, setMensagem] = useState<string>("");

  function cadastrar() {
    if (!nome.trim() || !email.trim() || !senha || !confirmaSenha) {
      setMensagem("Erro: Todos os campos devem ser preenchidos.");
      return;
    }

    if (senha.length < 6) {
      setMensagem("Erro: A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    if (senha !== confirmaSenha) {
      setMensagem("Erro: As senhas não coincidem.");
      return;
    }

    setMensagem("Cadastro realizado com sucesso!");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.campoTexto}
        value={nome}
        onChangeText={setNome}
        placeholder="Digite o seu nome"
        placeholderTextColor="pink"
      />

      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.campoTexto}
        value={email}
        onChangeText={setEmail}
        placeholder="Digite o seu e-mail"
        placeholderTextColor="pink"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.campoTexto}
        value={senha}
        onChangeText={setSenha}
        placeholder="Digite a sua senha"
        placeholderTextColor="pink"
        secureTextEntry={!mostrarSenha}
      />

      <Text style={styles.label}>Confirmação de Senha</Text>
      <TextInput
        style={styles.campoTexto}
        value={confirmaSenha}
        onChangeText={setConfirmaSenha}
        placeholder="Confirme a sua senha"
        placeholderTextColor="pink"
        secureTextEntry={!mostrarSenha}
      />

      <Button
        title={mostrarSenha ? "Ocultar Senhas" : "Mostrar Senhas"}
        onPress={() => setMostrarSenha(!mostrarSenha)}
      />

      <View style={{ marginVertical: 10 }} />

      <Button title="Cadastrar" onPress={cadastrar} />

      {mensagem !== "" && (
        <Text
          style={[
            styles.mensagem,
            { color: mensagem.startsWith("Erro") ? "red" : "green" },
          ]}
        >
          {mensagem}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  label: {
    marginTop: 12,
    marginBottom: 4,
    fontWeight: "bold",
  },
  campoTexto: {
    borderWidth: 2,
    borderColor: "#045220",
    borderRadius: 5,
    padding: 8,
  },
  mensagem: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "bold",
  },
});

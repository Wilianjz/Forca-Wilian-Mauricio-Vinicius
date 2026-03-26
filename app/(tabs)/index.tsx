import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const palavras = ["abacaxi", "relogio", "computador"];

export default function App() {
  const [palavra, setPalavra] = useState("");
  const [letra, setLetra] = useState("");
  const [letrasEscolhidas, setLetrasEscolhidas] = useState<string[]>([]);
  const [letrasErradas, setLetrasErradas] = useState<string[]>([]);
  const [letrasAcertadas, setLetrasAcertadas] = useState<string[]>([]);
  const [erros, setErros] = useState(0);
  const boneco = [
    "",
    "  O",
    "  O\n  |",
    "  O\n /|",
    "  O\n /|\\",
    "  O\n /|\\\n /",
    "  O\n /|\\\n / \\",
  ];
  const maxErros = boneco.length - 1;

  const palavraAtual = [...palavra]
    .map((letra) => {
      if (letrasAcertadas.includes(letra)) {
        return letra;
      } else {
        return "_";
      }
    })
    .join("");

  useEffect(() => {
    const p = palavras[Math.floor(Math.random() * palavras.length)];
    setPalavra(p.toUpperCase());
  }, []);

  useEffect(() => {
    if (palavraAtual === palavra) {
      alert("Você venceu");
    }
  }, [palavraAtual]);

  useEffect(() => {
    if (erros >= maxErros) {
      alert("Vc se fudeu! A palavra era:" + palavra);
    }
  }, [erros]);

  function tentarLetra() {
    const l = letra.toUpperCase();

    if (!l) return;

    if (letrasAcertadas.includes(l) || letrasErradas.includes(l)) {
      alert("Você já tentou essa letra");
      return;
    }

    if (palavra.includes(l)) {
      [1, 2, 3];
      setLetrasAcertadas([...letrasAcertadas, l]);
    } else {
      setLetrasErradas([...letrasErradas, l]);
      setErros(erros + 1);
    }

    setLetra("");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Forca</Text>

      <Text style={styles.palavra}>{}</Text>

      <TextInput
        value={letra}
        onChangeText={setLetra}
        maxLength={1}
        style={styles.input}
      />

      <Button title="Tentar" onPress={tentarLetra} />
      <Text>Palavra atual: {palavraAtual}</Text>
      <Text>Letras acertadas: {letrasAcertadas.join(", ")}</Text>
      <Text>Letras erradas: {letrasErradas.join(", ")}</Text>

      <Text style={styles.erros}>Erros: {erros}</Text>

      <Text style={{ fontFamily: "monospace", marginTop: 20 }}>
        {boneco[erros]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  titulo: {
    fontSize: 22,
    marginBottom: 10,
    color: "Black",
  },
  palavra: {
    color: "green",
    fontSize: 28,
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderBlockColor: "balck",
    width: 40,
    height: 60,
    textAlign: "center",
    marginBottom: 10,
    borderRadius: 10,
  },
  erros: {
    marginTop: 10,
    width: 120,
  },

  botao: {
    width: 120,
    marginTop: 10,
  },
});

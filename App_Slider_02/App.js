import React, { useState } from "react";
import { View, Text, TouchableHighlight, TextInput, Image, StyleSheet } from 'react-native';
import { Picker } from "@react-native-picker/picker";
import { estilos } from "./styleSheet/estilos";
import Slider from "@react-native-community/slider";

function App() {
  const [nome, setNome] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [filme, setFilme] = useState('Selecione um filme');
  const [mensagem, setMensagem] = useState('');
  const [nota, setNota] = useState(5);

  const imagensFilmes = {
    'Selecione um filme': require('./assets/claquete.png'),
    'Matrix': require('./assets/matrix.jpg'),
    'Vingadores': require('./assets/vingadores.jpg'),
    'The Batman': require('./assets/The_Batman_poster.jpg')
  };

  function mostrarMensagem() {
    if (nome == "") {
      setMensagem("");
    } else {
      // Adicionado a nota na mensagem e mudado "Pedido" para "Avaliador"
      setMensagem(`Avaliador: ${nome}\nFilme: ${filme}\nNota: ${nota}/10\nObservações: ${observacoes}`);
    }
  }

  return (
    <View style={estilos.conteudo}>

      <Text style={estilos.tituloConteudo}>Avalie o Filme!</Text>
      <TextInput
        placeholder="Digite seu nome"
        style={estilos.inputNome}
        value={nome}
        onChangeText={setNome}
      />

      <Text style={estilos.textoConteudo}>Escolha seu filme:</Text>
      <Picker
        selectedValue={filme}
        style={estilos.picker}
        onValueChange={(itemValue) => setFilme(itemValue)}
      >

        <Picker.Item label="Selecione um filme" value="Selecione um filme" />
        <Picker.Item label="Matrix" value="Matrix" />
        <Picker.Item label="Vingadores" value="Vingadores" />
        <Picker.Item label="The Batman" value="The Batman" />
      </Picker>

      <Image
        source={imagensFilmes[filme]}
        style={estilos.imagemFilme}
      />


      <Text style={estilos.textoNota}>Nota: {nota}</Text>

      <Slider
        style={{ width: 300, height: 40 }}
        minimumValue={0}
        maximumValue={10}
        step={1}
        value={nota}
        minimumTrackTintColor="#FFD700"
        maximumTrackTintColor="#e0e0e0"
        thumbTintColor="#FFD700"
        onValueChange={(valorSelecionado) => setNota(valorSelecionado)}
      />

      <TextInput
        placeholder="Observações adicionais"
        style={estilos.inputNome}
        value={observacoes}
        onChangeText={setObservacoes}
      />

      <TouchableHighlight
        style={estilos.botao}
        onPress={mostrarMensagem}>
        <Text style={estilos.textoBotao}>Avaliar</Text>
      </TouchableHighlight>

      <Text style={estilos.textoResultado}>{mensagem}</Text>

    </View>
  );
}

export default App;
import React, { useState } from "react";
import { View, Text, TouchableHighlight, TextInput, Image } from 'react-native';
import { Picker } from "@react-native-picker/picker";
import { estilos } from "./styleSheet/estilos";

function App() {
  const [nome, setNome] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [lanche, setLanche] = useState('Selecione um lanche');
  const [mensagem, setMensagem] = useState('');

  const imagensLanches = {
    'Selecione um lanche': require('./assets/selecionarprato.png'),
    'Hambúrguer': require('./assets/hamburguer.png'),
    'Pizza': require('./assets/pizza.png'),
    'Cachorro Quente': require('./assets/cachorroquente.png'),
    'Pastel': require('./assets/pastel.png')
  };

function mostrarMensagem() {
    if (nome == "") {
      setMensagem("");
    } else {
      setMensagem(`Pedido de: ${nome}\nLanche: ${lanche}\nObservações: ${observacoes}`);
    }
  }
  return (
    <View style={estilos.conteudo}>

      <Text style={estilos.tituloConteudo}>Lanchonete App</Text>
      <TextInput
        placeholder="Digite seu nome"
        style={estilos.inputNome}
        value={nome}
        onChangeText={setNome}
      />

      <Text style={estilos.textoConteudo}>Escolha seu lanche:</Text>
      <Picker
        selectedValue={lanche}
        style={estilos.picker}
        onValueChange={(itemValue) => setLanche(itemValue)}
      >
        <Picker.Item label="Selecione um lanche" value="Selecione um lanche" />
        <Picker.Item label="Hambúrguer" value="Hambúrguer" />
        <Picker.Item label="Pizza" value="Pizza" />
        <Picker.Item label="Cachorro Quente" value="Cachorro Quente" />
        <Picker.Item label="Pastel" value="Pastel" />
      </Picker>

      <Image
        source={imagensLanches[lanche]}
        style={estilos.imagemLanche}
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
        <Text style={estilos.textoBotao}>Fazer Pedido</Text>
      </TouchableHighlight>

      <Text style={estilos.textoResultado}>{mensagem}</Text>

    </View>
  );
}
export default App;
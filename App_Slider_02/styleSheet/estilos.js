import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  conteudo: {
    flex: 1,
    backgroundColor: '#4b535e', 
    padding: 30,
    alignItems: 'center', 
    justifyContent: 'center', 
  },
  tituloConteudo: {
    fontSize: 20,
    color: '#ffffff',
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold', 
  },
  inputNome: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    height: 45,
    borderRadius: 5,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 20,
    borderColor: '#ccc',
    borderWidth: 1,
  },
  textoConteudo: {
    fontSize: 18,
    color: '#ffffff',
    marginBottom: 10,
    textAlign: 'center',
  },
  picker: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    height: 50,
    marginBottom: 20,
    borderRadius: 5,
  },
  imagemFilme: {
    width: 350,
    height: 350,
    resizeMode: 'contain', 
    alignSelf: 'center',   
    marginBottom: 20,
  },
  textoNota: { 
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff', 
    marginBottom: 10,
    textAlign: 'center',
  },
  botao: {
    width: '50%',
    backgroundColor: '#ffbb01', 
    height: 50,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10, 
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  textoResultado: {
    fontSize: 16,
    color: '#ffffff', 
    textAlign: 'center', 
    marginTop: 20, 
    lineHeight: 24, 
    fontWeight: '500', 
  }
});
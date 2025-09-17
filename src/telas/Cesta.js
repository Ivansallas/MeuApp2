import React from 'react';
import {
  StyleSheet,
  Image,
  Dimensions,
  Text,
  View,
  TouchableOpacity,
} from "react-native";

import topo from "../../assets/topo.png";
import logo from "../../assets/logo.png";

export default function Cesta() {
  return (
    <>
      <Image source={topo} style={estilos.topo} />

      <Text style={estilos.titulo}> Detalhes Da Cesta </Text>

      <View style={estilos.cesta}>
        <Text style={estilos.nome}> Itens da cesta </Text>
        <View style={estilos.fazenda}>
          <Image source={logo} style={estilos.imagemFazenda} />
          <Text style={estilos.nomefazenda}> Jenny jack frams </Text>
        </View>
        <Text style={estilos.descricao}>
          Uma cesta com frutas frescas selecionadas, cuidadosamente escolhidas
          para garantir qualidade e sabor. Ideal para quem busca uma alimentação
          saudável e prática no dia a dia.
        </Text>
        <Text style={estilos.preco}> R$ 40,00</Text>

        <TouchableOpacity style={estilos.botao}>
          <Text style={estilos.textoBotao}>Comprar</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const largura = Dimensions.get("screen").width;

const estilos = StyleSheet.create({
  topo: {
    width: "100%",
    height: (578 / 768) * largura,
    fontFamily: "Montserrat",
  },
  titulo: {
    width: "100%",
    position: "absolute",
    textAlign: "center",
    fontSize: 20,
    lineHeight: 32,
    color: "#ffffff",
    padding: 50,
  },
  cesta: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  nome: {
    color: "#2A9F85",
    fontSize: 26,
    lineHeight: 42,
    fontWeight: "bold",
    marginTop: 32,
    fontFamily: "Montserrat_700Bold ",
  },
  fazenda: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  imagemFazenda: {
    width: 32,
    height: 32,
  },
  nomefazenda: {
    fontSize: 16,
    lineHeight: 26,
    marginLeft: 12,
  },
  descricao: {
    color: "#A3A3A3",
    fontSize: 16,
    lineHeight: 26,
  },
  preco: {
    color: "#2A9F85",
    fontWeight: "bold",
    fontSize: 26,
    lineHeight: 42,
  },
  botao: {
    backgroundColor: "#2A9F85",
    paddingVertical: 12,
    borderRadius: 6,
    marginTop: 16,
    alignItems: "center",
  },
  textoBotao: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

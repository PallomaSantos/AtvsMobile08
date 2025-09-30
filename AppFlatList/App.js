import React from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";

const dados = [
  { id: '1', nome: "Knight", imagem: "https://images.squarespace-cdn.com/content/v1/606d159a953867291018f801/1619987722169-VV6ZASHHZNRBJW9X0PLK/Key_Art_02_layeredjpg.jpg?format=1500w" },
  { id: '2', nome: "Hornet", imagem: "https://veja.abril.com.br/wp-content/uploads/2025/09/hk-ss.webp?crop=1&resize=1212,909" },
  { id: '3', nome: "Grimm", imagem: "https://images.steamusercontent.com/ugc/943965392593914591/94DF4CD5139F3AAD046DDE2B4CC03E199120D0DC/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false" },
  { id: '4', nome: ""}
];

export default function App() {
  return (
    <View style={styles.container}>
      <FlatList
        data={dados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.imagem }} style={styles.imagem} />
            <Text style={styles.texto}>{item.nome}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingTop: 50, 
    backgroundColor: "#000" },
  item: { 
  flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 20, 
    paddingHorizontal: 10 },
  imagem: { 
    width: 200, 
    height: 200, 
    marginRight: 50 },
  texto: { 
    fontSize: 18, 
    color: "#fff" },
});

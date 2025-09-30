import React from 'react';
import { Text, ScrollView, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao App Radiohead - Capas</Text>
      <Text style={styles.text}>App mostrando as capas dos álbuns da banda.</Text>
      <Button title="Ir para Sobre" onPress={() => navigation.navigate('Sobre')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#f0f0f0' },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 15,
    color: '#db2626e1' },
  text: { 
    fontSize: 20, 
    marginVertical: 15, 
    lineHeight: 22 },
});

import React from 'react';
import { Text, ScrollView, Image, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
        <Text style={styles.title}>App Radiohead - Capas de álbuns</Text>
        <Image 
            source={require('../assets/TheBends.jpg')}
            style={styles.image}
        />
        <Image 
            source={require('../assets/okComputer.jpg')}
            style={styles.image}
        />
        <Image 
            source={require('../assets/Creep.png')}
            style={styles.image}
        />
        <Image
            source={require('../assets/InRainbows.jpg')}
            style={styles.image}
        />
    </ScrollView>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    padding: 20, 
    backgroundColor: '#fff' 
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 15, 
    color: '#db2626e1' 
  },
  image: { 
    width: '100%', 
    height: 400, 
    borderRadius: 10,
    marginBottom: 20, 
  },
});



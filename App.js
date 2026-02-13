import React, {useState} from 'react';

import {View, Text, Image, Button, StyleSheet} from 'react-native';

export default function app(){

  message = 'olá, Mundo'

  return (
    <View style={styles.container}>

    <Text style={styles.title}>{message}</Text>

    <Image
    source={{uri: 'https://reactnative.dev/img/tiny_logo.png'}}
    style={styles.image}
    />

    <Button title='Clique aqui' />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgrounColor: '#f5f5f5',
  },
  title: {
    fontSize:22,
    fontWeight:'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  image: {
    width: 100,
    height:100,
    marginBottom: 20,
  }
});
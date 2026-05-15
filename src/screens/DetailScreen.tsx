import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { useRoute } from '@react-navigation/native';

export default function DetailScreen() {
  const route = useRoute<any>();

  const {
    id,
    nombre,
    conductor,
  } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Detalle de Ruta
      </Text>

      <View style={styles.card}>
        <Text style={styles.text}>
          ID: {id}
        </Text>

        <Text style={styles.text}>
          Ruta: {nombre}
        </Text>

        <Text style={styles.text}>
          Conductor:
          {conductor}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F5F9',
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#FFF',
    padding: 25,
    borderRadius: 20,
  },

  text: {
    fontSize: 20,
    marginBottom: 15,
  },
});
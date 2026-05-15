import React, {
  useContext,
} from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { FavoritesContext } from '../context/FavoritesContext';

export default function FavoritesScreen() {
  const { rutas } = useContext(
    FavoritesContext
  );

  const favoritos = rutas.filter(
    (ruta) => ruta.favorito
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Rutas Favoritas
      </Text>

      {favoritos.length === 0 ? (
        <Text style={styles.empty}>
          No hay favoritos aún
        </Text>
      ) : (
        <FlatList
          data={favoritos}
          keyExtractor={(item) =>
            item.id
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View
                style={styles.row}
              >
                <Text
                  style={
                    styles.route
                  }
                >
                  {item.nombre}
                </Text>

                <Ionicons
                  name='heart'
                  size={26}
                  color='red'
                />
              </View>

              <Text
                style={
                  styles.driver
                }
              >
                Conductor:
                {item.conductor}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F5F9',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 18,
    color: '#777',
  },

  card: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 18,
    marginBottom: 18,

    elevation: 5,
  },

  row: {
    flexDirection: 'row',

    justifyContent:
      'space-between',

    alignItems: 'center',
  },

  route: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  driver: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
});
import React, {
  useContext,
} from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useNavigation } from '@react-navigation/native';

import { FavoritesContext } from '../context/FavoritesContext';

export default function HomeScreen() {
  const navigation = useNavigation<any>();

  const {
    rutas,
    toggleFavorito,
  } = useContext(
    FavoritesContext
  );

  const favoritos = rutas.filter(
    (ruta) => ruta.favorito
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Rutas Escolares
      </Text>

      <Text style={styles.subTitle}>
        Favoritos:
        {favoritos.length}
      </Text>

      <FlatList
        data={rutas}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() =>
              navigation.navigate(
                'Detalle',
                {
                  id: item.id,
                  nombre: item.nombre,
                  conductor:
                    item.conductor,
                }
              )
            }
          >
            <View style={styles.topRow}>
              <Text style={styles.title}>
                {item.nombre}
              </Text>

              <TouchableOpacity
                onPress={() =>
                  toggleFavorito(
                    item.id
                  )
                }
              >
                <Ionicons
                  name={
                    item.favorito
                      ? 'heart'
                      : 'heart-outline'
                  }
                  size={30}
                  color='red'
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.driver}>
              Conductor:
              {item.conductor}
            </Text>

            <Text style={styles.more}>
              Toca para ver detalles
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F5F9',
    padding: 20,
  },

  header: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#222',
  },

  subTitle: {
    fontSize: 18,
    marginBottom: 20,
    color: '#666',
  },

  card: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 18,
    marginBottom: 18,

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.1,

    shadowRadius: 6,

    elevation: 5,
  },

  topRow: {
    flexDirection: 'row',

    justifyContent:
      'space-between',

    alignItems: 'center',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
  },

  driver: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },

  more: {
    marginTop: 15,
    color: '#61DAFB',
    fontWeight: '600',
  },
});
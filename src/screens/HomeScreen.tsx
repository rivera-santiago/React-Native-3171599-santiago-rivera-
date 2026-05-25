import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { HomeScreenProps } from '../navigation/types';
import { useItemsStore } from '../stores/itemsStore';
import { useSavedStore } from '../stores/savedStore';
import { Route } from '../types';

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const routes = useItemsStore((state) => state.routes);
  const { addRoute, savedRoutes } = useSavedStore();

  const isSaved = (routeId: string) => savedRoutes.some((r) => r.id === routeId);

  const renderItem = ({ item }: { item: Route }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => navigation.navigate('Detail', { route: item })}
    >
      <View style={styles.cardInfo}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>{item.schedule}</Text>
        <Text style={styles.details}>Estudiantes: {item.students.length}</Text>
      </View>
      <TouchableOpacity 
        style={[styles.saveBtn, isSaved(item.id) && styles.savedBtn]}
        onPress={() => addRoute(item)}
        disabled={isSaved(item.id)}
      >
        <Text style={styles.btnText}>{isSaved(item.id) ? 'Guardado' : 'Guardar'}</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={routes}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  list: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardInfo: { flex: 1 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 4 },
  details: { fontSize: 12, color: '#888' },
  saveBtn: {
    backgroundColor: '#2f95dc',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  savedBtn: { backgroundColor: '#4caf50' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
});

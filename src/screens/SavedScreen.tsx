import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useSavedStore } from '../stores/savedStore';
import { Route } from '../types';

export default function SavedScreen() {
  const { savedRoutes, removeRoute, clearSaved } = useSavedStore();

  const renderItem = ({ item }: { item: Route }) => (
    <View style={styles.card}>
      <View style={styles.cardInfo}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>Conductor: {item.driver.name}</Text>
      </View>
      <TouchableOpacity 
        style={styles.removeBtn}
        onPress={() => removeRoute(item.id)}
      >
        <Text style={styles.btnText}>Quitar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {savedRoutes.length > 0 ? (
        <>
          <TouchableOpacity style={styles.clearBtn} onPress={clearSaved}>
            <Text style={styles.clearBtnText}>Limpiar Todo</Text>
          </TouchableOpacity>
          <FlatList
            data={savedRoutes}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
          />
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No tienes rutas guardadas.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  list: { padding: 16 },
  clearBtn: { alignSelf: 'flex-end', margin: 16, marginBottom: 0 },
  clearBtnText: { color: '#e53935', fontWeight: 'bold', fontSize: 16 },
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
  subtitle: { fontSize: 14, color: '#666' },
  removeBtn: {
    backgroundColor: '#e53935',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 18, color: '#888' },
});

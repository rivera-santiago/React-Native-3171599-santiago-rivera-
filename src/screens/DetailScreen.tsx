import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { DetailScreenProps } from '../navigation/types';
import { useSavedStore } from '../stores/savedStore';

export default function DetailScreen({ route, navigation }: DetailScreenProps) {
  const { route: routeItem } = route.params;
  const { savedRoutes, addRoute, removeRoute } = useSavedStore();

  const isSaved = savedRoutes.some((r) => r.id === routeItem.id);

  const toggleSave = () => {
    if (isSaved) {
      removeRoute(routeItem.id);
    } else {
      addRoute(routeItem);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{routeItem.name}</Text>
        <Text style={styles.schedule}>{routeItem.schedule}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Conductor</Text>
        <Text style={styles.text}>{routeItem.driver.name} - {routeItem.driver.phone}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Vehículo</Text>
        <Text style={styles.text}>{routeItem.vehicle.model} (Capacidad: {routeItem.vehicle.capacity})</Text>
        <Text style={styles.text}>Patente: {routeItem.vehicle.plate}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Estudiantes ({routeItem.students.length})</Text>
        {routeItem.students.map((student) => (
          <View key={student.id} style={styles.studentItem}>
            <Text style={styles.studentName}>{student.name} ({student.grade})</Text>
            <Text style={styles.studentAddress}>{student.address}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity 
        style={[styles.actionBtn, isSaved ? styles.removeBtn : styles.addBtn]}
        onPress={toggleSave}
      >
        <Text style={styles.actionBtnText}>
          {isSaved ? 'Quitar de Mis Rutas' : 'Guardar en Mis Rutas'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { padding: 20, backgroundColor: '#fff', marginBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold' },
  schedule: { fontSize: 16, color: '#666', marginTop: 5 },
  section: { padding: 20, backgroundColor: '#fff', marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  text: { fontSize: 16, color: '#444', marginBottom: 5 },
  studentItem: { marginBottom: 10, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  studentName: { fontSize: 16, fontWeight: '500' },
  studentAddress: { fontSize: 14, color: '#666' },
  actionBtn: { margin: 20, padding: 15, borderRadius: 8, alignItems: 'center' },
  addBtn: { backgroundColor: '#2f95dc' },
  removeBtn: { backgroundColor: '#e53935' },
  actionBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

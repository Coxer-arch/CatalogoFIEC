import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function DetalleCursoScreen({ route, navigation }) {
  const { curso } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{curso.nombre}</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Créditos:</Text>
        <Text style={styles.valor}>{curso.creditos}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Semestre:</Text>
        <Text style={styles.valor}>{curso.semestre}</Text>
      </View>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Matricula', { curso })}>
        <Text style={styles.btnText}>Matricular este curso</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f7fb' },
  title:     { fontSize: 22, fontWeight: 'bold', color: '#1F3864', marginBottom: 20 },
  card:      { flexDirection: 'row', backgroundColor: '#fff', padding: 14, borderRadius: 8, marginBottom: 10, elevation: 1 },
  label:     { fontWeight: 'bold', color: '#2E75B6', width: 100 },
  valor:     { color: '#333' },
  btn:       { marginTop: 30, backgroundColor: '#2E75B6', padding: 14, borderRadius: 8, alignItems: 'center' },
  btnText:   { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
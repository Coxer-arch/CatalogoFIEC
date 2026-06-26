import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput } from 'react-native';

const CURSOS = [
  { id: '1', nombre: 'Programación Móvil',      creditos: 3, semestre: 'I-2025' },
  { id: '2', nombre: 'Inteligencia Artificial',  creditos: 4, semestre: 'I-2025' },
  { id: '3', nombre: 'Redes de Computadoras',    creditos: 3, semestre: 'II-2024' },
  { id: '4', nombre: 'Base de Datos II',          creditos: 3, semestre: 'I-2025' },
  { id: '5', nombre: 'Animación Web',             creditos: 2, semestre: 'I-2025' },
];

export default function CursosScreen({ navigation }) {
  const [busqueda, setBusqueda] = useState('');
  const cursosFiltrados = CURSOS.filter(c =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Detalle', { curso: item })}>
      <Text style={styles.nombre}>{item.nombre}</Text>
      <Text style={styles.info}>{item.creditos} créditos · {item.semestre}</Text>
    </TouchableOpacity>
  );
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.buscador}
        placeholder="Buscar curso..."
        value={busqueda}
        onChangeText={setBusqueda}
      />
      <FlatList
        data={cursosFiltrados}
        keyExtractor={i => i.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.vacio}>No se encontraron cursos.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f7fb' },
  buscador:  { backgroundColor: '#fff', borderRadius: 8, padding: 10, marginBottom: 12, borderWidth: 1, borderColor: '#ddd', fontSize: 15 },
  item:      { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 10, elevation: 2 },
  nombre:    { fontSize: 16, fontWeight: 'bold', color: '#1F3864' },
  info:      { fontSize: 13, color: '#595959', marginTop: 4 },
  vacio:     { textAlign: 'center', color: '#999', marginTop: 40 },
});
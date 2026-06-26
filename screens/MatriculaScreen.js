import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

export default function MatriculaScreen({ route }) {
  const { curso } = route.params;
  const [nombre, setNombre] = useState('');
  const [cedula, setCedula] = useState('');
  const [semestre, setSemestre] = useState('');
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Formulario de Matrícula</Text>
      <Text style={styles.curso}>Curso: {curso.nombre}</Text>
      <Text style={styles.label}>Nombre completo</Text>
      <TextInput style={styles.input} placeholder="Ej. Juan Pérez" value={nombre} onChangeText={setNombre} />
      <Text style={styles.label}>Cédula</Text>
      <TextInput style={styles.input} placeholder="Ej. 8-123-4567" value={cedula} onChangeText={setCedula} keyboardType="numeric" />
      <Text style={styles.label}>Semestre</Text>
      <TextInput style={styles.input} placeholder="Ej. I-2025" value={semestre} onChangeText={setSemestre} />
      <TouchableOpacity style={styles.btn} onPress={() => Alert.alert('Simulación', 'Formulario enviado correctamente')}>
        <Text style={styles.btnText}>Enviar Matrícula</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f5f7fb', flexGrow: 1 },
  titulo:    { fontSize: 20, fontWeight: 'bold', color: '#1F3864', marginBottom: 6 },
  curso:     { color: '#2E75B6', marginBottom: 20, fontStyle: 'italic' },
  label:     { fontWeight: 'bold', color: '#333', marginBottom: 4 },
  input:     { backgroundColor: '#fff', borderRadius: 8, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: '#ddd', fontSize: 15 },
  btn:       { backgroundColor: '#2E75B6', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  btnText:   { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
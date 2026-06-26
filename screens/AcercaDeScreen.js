import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AcercaDeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Acerca de</Text>
      <Text style={styles.texto}>Ernesto Cox</Text>
      <Text style={styles.texto}>Francisco Campos</Text>
      <Text style={styles.texto}>Curso: Programación Móvil</Text>
      <Text style={styles.texto}>Profesor: Juan Medina</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#f5f7fb' },
  titulo:    { fontSize: 22, fontWeight: 'bold', color: '#1F3864', marginBottom: 20 },
  texto:     { fontSize: 15, color: '#333', marginBottom: 8 },
});
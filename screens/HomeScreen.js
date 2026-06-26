import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido a CatálogoFIEC</Text>
      <Text style={styles.subtitle}>Explora los cursos disponibles</Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Cursos')}>
        <Text style={styles.btnText}>Ver Catálogo de Cursos</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#f5f7fb' },
  title:     { fontSize: 22, fontWeight: 'bold', color: '#1F3864', marginBottom: 8, textAlign: 'center' },
  subtitle:  { fontSize: 15, color: '#595959', marginBottom: 30 },
  btn:       { backgroundColor: '#2E75B6', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  btnText:   { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

export default HomeScreen;
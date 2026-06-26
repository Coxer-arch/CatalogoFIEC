import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Importamos las pantallas
import HomeScreen from '../screens/HomeScreen';
import CursosScreen from '../screens/CursosScreen';
import DetalleCursoScreen from '../screens/DetalleCursoScreen';
import AcercaDeScreen from '../screens/AcercaDeScreen';
import MatriculaScreen from '../screens/MatriculaScreen';

// Verificación en consola
console.log('HomeScreen:', HomeScreen);
console.log('CursosScreen:', CursosScreen);
console.log('DetalleCursoScreen:', DetalleCursoScreen);
console.log('AcercaDeScreen:', AcercaDeScreen);
console.log('MatriculaScreen:', MatriculaScreen);

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const headerOpts = {
  headerStyle: { backgroundColor: '#2E75B6' },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

function CatalogoStack() {
  return (
    <Stack.Navigator screenOptions={headerOpts}>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
      <Stack.Screen name="Cursos" component={CursosScreen} options={{ title: 'Cursos FIEC' }} />
      <Stack.Screen name="Detalle" component={DetalleCursoScreen} options={{ title: 'Detalle del Curso' }} />
      <Stack.Screen name="Matricula" component={MatriculaScreen} options={{ title: 'Matrícula' }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Catálogo') iconName = 'book-outline';
          else if (route.name === 'Acerca de') iconName = 'information-circle-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2E75B6',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Catálogo" component={CatalogoStack} options={{ headerShown: false }} />
      <Tab.Screen name="Acerca de" component={AcercaDeScreen} />
    </Tab.Navigator>
  );
}
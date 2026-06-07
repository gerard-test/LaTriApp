import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, Platform } from 'react-native';

export default function SplashScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      {/* Círculo contenedor con borde azul marino */}
      <View style={styles.circleContainer}>
        <Image 
          source={require('../assets/fef_logo.png')} 
          style={styles.logo} 
          resizeMode="contain"
        />
      </View>
      
      {/* Título de la aplicación */}
      <Text style={styles.title}>APLICACIÓN TRI COLOR</Text>
      
      {/* Subtítulo dinámico */}
      <Text style={styles.subtitle}>El camino al Mundial 2026</Text>

      {/* Botón de ingreso */}
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.replace('Home')}
      >
        <Text style={styles.buttonText}>Ingresar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFDD00', // El fondo amarillo exacto de tu diseño
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  circleContainer: {
    width: 220,
    height: 220,
    borderRadius: 110, // La mitad exacta del tamaño para asegurar un círculo perfecto
    borderWidth: 4,
    borderColor: '#002F6C', // El tono de azul marino del borde
    backgroundColor: '#FFDD00', // Fondo idéntico para integrarse limpiamente
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden', // Evita que la imagen sobresalga del límite circular
    marginBottom: 35,
  },
  logo: {
    width: '80%', // Deja un margen elegante dentro de la circunferencia azul
    height: '80%',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#002F6C', // Azul marino idéntico al diseño
    textAlign: 'center',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E31B23', // El color rojo vibrante de la tipografía inferior
    textAlign: 'center',
    marginBottom: 50,
  },
  button: {
    backgroundColor: '#002F6C',
    paddingVertical: 14,
    paddingHorizontal: 45,
    borderRadius: 25,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: '0px 3px 6px rgba(0,0,0,0.3)',
      },
    }),
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
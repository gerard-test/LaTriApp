import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  ScrollView, 
  Platform,
  SafeAreaView
} from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {/* 1. TÍTULO */}
        <Text style={styles.homeTitle}>La Selección de Todos</Text>
        
        {/* 2. IMAGEN (Foto representativa del Estadio/Equipo vía URL) */}
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=800&q=80' }} 
          style={styles.homeImage}
          resizeMode="cover"
        />
        
        {/* 3. TEXTO DESCRIPCIÓN */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.homeDescription}>
            La Selección Ecuatoriana de Fútbol, conocida cariñosamente como "La Tri", 
            representa la pasión, la garra y el orgullo de todo un país. Con miras al 
            próximo Mundial, el equipo combina juventud, talento internacional y una 
            determinación inquebrantable para dejar el nombre de Ecuador en lo más alto del fútbol global.
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F5F5', // Color neutro claro para el fondo
  },
  scrollContainer: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#002F6C',
    marginBottom: 20,
    textAlign: 'center',
    marginTop: Platform.OS === 'android' ? 10 : 0,
  },
  homeImage: {
    width: '100%',
    height: 240,
    borderRadius: 16,
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3.84,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.15)',
      },
    }),
  },
  descriptionContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 6,
    borderLeftColor: '#E31B23', // Detalle en rojo tricolor
    width: '100%',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2.22,
      },
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0px 1px 4px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  homeDescription: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
    textAlign: 'justify',
  },
});
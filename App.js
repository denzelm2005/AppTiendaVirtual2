import { StyleSheet, Text, View, TextInput, ScrollView } from "react-native";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Categoria from "./components/Categoria";
import Entypo from '@expo/vector-icons/Entypo';
import Producto from "./components/Producto";
import React from "react";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.busqueda}>
        <FontAwesome5
          name="search"
          size={20}
          color="#667eea"
          style={styles.searchIcon}
        />
        <TextInput placeholder="Buscar" style={styles.searchInput} />
      </View>

      <View style={styles.containerCategoria}>

        <ScrollView horizontal>
          <Categoria nombre="tshirt" texto="Moda" color="white" />
          <Categoria nombre="bus" texto="Autos" />
          <Categoria nombre="baby" texto="Bebes" />
          <Categoria nombre="football-ball" texto="Deportes" />
          <Categoria nombre="home" texto="Hogar" />
          <Categoria nombre="music" texto="Musica" />
          <Categoria nombre="gamepad" texto="Videojuegos" />
        </ScrollView>
      </View>
      <Text style={styles.textonew}>News</Text>
<ScrollView>
      

      <View style={styles.containerProductos}>

        <Producto

          imagen="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80
            &w=397&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          texto="Pantalón Deportivo"
          precio="$25"
          tiempo="Hace 1 hora"
          favorito={"heart"} size={20} style={styles.heart}
        />
        <Producto
          imagen="https://images.unsplash.com/photo-1696086152513-c74dc1d4b135?
            w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNhbWlzYXxlbnwwfHwwfHx8MA%3D%3D"
          texto="Camisa"
          precio="$50"
          tiempo="Hace 2 horas"
          favorito={"heart"} size={20} style={styles.heart}
        />





        <Producto
          imagen="https://images.unsplash.com/photo-1638478889456-4e38c4b24246?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z2FtZSUyMGNvbnNvbGV8ZW58MHx8MHx8fDA%3D"
          texto="Mandos"
          precio="$25"
          tiempo="Entrega en 3 días"
          favorito={"heart"} size={20} style={styles.heart}
        />

        <Producto
          imagen="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          texto="Balon Futbol"
          precio="$25"
          tiempo="Entrega en 3 días"
          favorito={"heart"} size={20} style={styles.heart}
        />

        <Producto
          imagen="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          texto="Balon Futbol"
          precio="$25"
          tiempo="Entrega en 3 días"
          favorito={"heart"} size={20} style={styles.heart}
        />

        <Producto
          imagen="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          texto="Balon Futbol"
          precio="$25"
          tiempo="Entrega en 3 días"
          favorito={"heart"} size={20} style={styles.heart}
        />


      </View>
</ScrollView>


    </View>

  );
}


const styles = StyleSheet.create({
  container: {
    flex: 2,
    padding: 10,
    backgroundColor: "#667eea59",
  },

  containerProductos: {
    flex: 1,
    flexDirection: "row",        // los coloca en fila
    flexWrap: "wrap",            // salta de línea cuando no caben
    justifyContent: "space", // distribuye el espacio
    marginTop: 11,
    padding: 10,
  },



  containerCategoria: {
    flexDirection: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 8,
    margin: 10,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
   
  },




  busqueda: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 30,
    paddingHorizontal: 18,
    paddingVertical: 8,
    margin: 20,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  searchIcon: {
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#000000ff",
  },

  textonew: {
    fontSize: 22,        // tamaño de letra
    color: "#333",       // color gris oscuro
    fontWeight: "500",   // semi-negrita
    lineHeight: 22,      // altura de línea
    textAlign: "left",   // alineación a la izquierda
    letterSpacing: 1,
    fontWeight: "bold", // espacio entre letras
  },

});

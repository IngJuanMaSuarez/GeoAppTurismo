import { InicializarMapa } from './components/InicializarMapa.js';
import { CargarCapas } from './components/CargarCapas.js';
import { AgregarEventosPopUps } from './components/AgregarEventosPopUps.js';
import { Geocodificacion } from './components/Geocodificacion.js';
import { CrearLeyenda } from './components/CrearLeyenda.js';
import { FiltrarCategoria } from './components/FiltrarCategoria.js';

let YOUR_ACCESS_TOKEN = "pk.99b11b386bdb98032e2484cebf760601"
const ingresarDatos = document.getElementById("ingresarDatos");
const btnBuscar = document.getElementById("btnBuscar");
const textVisualizarDistancia = document.getElementById("visualizacion-distancia");
const btnLimpiarRuta = document.getElementById("btnLimpiarRuta");

navigator.geolocation.getCurrentPosition((posicion) => {

    let latitudUsuario = posicion.coords.latitude;
    let longitudUsuario = posicion.coords.longitude;

    const map = InicializarMapa(longitudUsuario, latitudUsuario);
    CargarCapas(map)
    AgregarEventosPopUps(map, longitudUsuario, latitudUsuario, YOUR_ACCESS_TOKEN, textVisualizarDistancia);
    Geocodificacion(map, longitudUsuario, latitudUsuario, btnBuscar, YOUR_ACCESS_TOKEN, ingresarDatos, textVisualizarDistancia, btnLimpiarRuta)
    CrearLeyenda()
    FiltrarCategoria(map)

})
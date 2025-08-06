export function InicializarMapa(longitudUsuario, latitudUsuario){
    return new maplibregl.Map({
        container: 'map', // container id
        style: 'https://api.maptiler.com/maps/openstreetmap/style.json?key=JTyJ8wcoof3XBOEEMnYd', // style URL
        center: [longitudUsuario, latitudUsuario], // starting position [lng, lat]
        zoom: 12 // starting zoom
    });
}
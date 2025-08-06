export function Ruteo(
    map,
    longitudUsuario, 
    latitudUsuario, 
    longitudPOI, 
    latitudPOI, 
    YOUR_ACCESS_TOKEN, 
    textVisualizarDistancia
){
    
    if(map.getSource('ruta_source')){
        map.removeLayer('ruta_layer');
        map.removeSource('ruta_source');
    }

    fetch(`https://us1.locationiq.com/v1/directions/driving/${longitudUsuario},${latitudUsuario};${longitudPOI},${latitudPOI}?key=${YOUR_ACCESS_TOKEN}&geometries=geojson`)
        .then((response) => response.json())
        .then((dataRuteo) => {

        let ruta = dataRuteo.routes[0].geometry;
        let distancia = dataRuteo.routes[0].distance;

        textVisualizarDistancia.textContent = `Distancia ${distancia} km`

        map.addSource('ruta_source', {
            'type': 'geojson',
            'data': ruta
        });

        map.addLayer({
            'id': 'ruta_layer',
            'type': 'line',
            'source': 'ruta_source',
            'paint': {
                'line-color': '#FF0000',
                'line-width': 4,
            }
        });

    })
}
export function CargarCapas(map) {
    
    map.on('load', () => {

        map.addSource('puntos_interes_source', {
            'type': 'geojson',
            'data': 'https://services2.arcgis.com/RVvWzU3lgJISqdke/ArcGIS/rest/services/nombregeografico/FeatureServer/0/query?where=1%3D1&objectIds=&geometry=-75.2920%2C4.3831%2C-75.1151%2C4.5297&geometryType=esriGeometryEnvelope&inSR=&spatialRel=esriSpatialRelIntersects&resultType=none&distance=0.0&units=esriSRUnit_Meter&relationParam=&returnGeodetic=false&outFields=*&returnGeometry=true&featureEncoding=esriDefault&multipatchOption=xyFootprint&maxAllowableOffset=&geometryPrecision=&outSR=&defaultSR=&datumTransformation=&applyVCSProjection=false&returnIdsOnly=false&returnUniqueIdsOnly=false&returnCountOnly=false&returnExtentOnly=false&returnQueryGeometry=false&returnDistinctValues=false&cacheHint=false&collation=&orderByFields=&groupByFieldsForStatistics=&outStatistics=&having=&resultOffset=&resultRecordCount=&returnZ=false&returnM=false&returnTrueCurves=false&returnExceededLimitFeatures=true&quantizationParameters=&sqlFormat=none&f=pgeojson&token='
            // 'data': './data/poi.geojson'
        });

        map.addLayer({
            'id': 'puntos_interes_layer',
            'type': 'circle',
            'source': 'puntos_interes_source',
            'paint': {
                'circle-radius': 5,
                'circle-stroke-width': 1,
                'circle-stroke-color': '#ffffff',
                'circle-color': [
                    "match",
                    ['get', 'NGCategori'],
                    1, "#1f77b4", // Ambiente y desarrollo sostenible
                    2, "#ff7f0e", // Comercio industria y turismo
                    3, "#2ca02c", // Cultura y ocio
                    4, "#d62728", // Deporte y recreacion
                    5, "#9467bd", // Educacion
                    6, "#8c564b", // Minas y energia
                    7, "#e377c2", // Salud y proteccion social
                    8, "#7f7f7f", // Seguridad y defensa
                    9, "#bcbd22", // Transporte
                    10, "#17becf", // Unidad administrativa
                    11, "#f5b041", // Vivienda, ciudad y territorio
                    12, "#4b0082", // Economia y finanzas
                    13, "#2e8b57", // Funcion publica
                    14, "#000000", // Otro
                    "#cccccc" // Color por defecto (si el valor no coincide)
                ]
            }
        });
    })
}
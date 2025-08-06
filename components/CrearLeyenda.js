export function CrearLeyenda(){
    
    const menuHamburguesa = document.getElementById('btn-menu-hamburguesa');
    const sidebar = document.getElementById('sidebar');
    const leyenda = document.getElementById('cuerpo-leyenda');

    menuHamburguesa.addEventListener('click', () => {
        sidebar.classList.toggle('activo')
    })

    const categorias = [
        { id: 1, nombre: "Ambiente y desarrollo sostenible", color: "#1f77b4"},
        { id: 2, nombre: "Comercio industria y turismo", color: "#ff7f0e"},
        { id: 3, nombre: "Cultura y ocio", color: "#2ca02c"},
        { id: 4, nombre: "Deporte y recreacion", color: "#d62728"},
        { id: 5, nombre: "Educacion", color: "#9467bd"},
        { id: 6, nombre: "Minas y energia", color: "#8c564b"},
        { id: 7, nombre: "Salud y proteccion social", color: "#e377c2"},
        { id: 8, nombre: "Seguridad y defensa", color: "#7f7f7f"},
        { id: 9, nombre: "Transporte", color: "#bcbd22"},
        { id: 10, nombre: "Unidad administrativa", color: "#17becf"},
        { id: 11, nombre: "Vivienda, ciudad y territorio", color: "#f5b041"},
        { id: 12, nombre: "Economia y finanzas", color: "#4b0082"},
        { id: 13, nombre: "Funcion publica", color: "#2e8b57"},
        { id: 14, nombre: "Otro", color: "#000000"}
    ]

    categorias.forEach(categoria => {

        let item = document.createElement('div');
        let color = document.createElement('span')
        let nombre = document.createElement('span')

        item.className = "item-leyenda"
        color.className = "color-leyenda"

        color.style.backgroundColor = categoria.color
        nombre.textContent = categoria.nombre

        item.appendChild(color)
        item.appendChild(nombre)
        leyenda.appendChild(item)

    })

}
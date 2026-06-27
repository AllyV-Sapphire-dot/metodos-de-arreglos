// tienda.js

// Arreglo inicial con más de 5 productos
const productos = [
    { nombre: "Teclado Mecánico", precio: 85, categoria: "Electrónica" },
    { nombre: "Mouse Gamer", precio: 45, categoria: "Electrónica" },
    { nombre: "Monitor 4K", precio: 350, categoria: "Electrónica" },
    { nombre: "Audífonos Bluetooth", precio: 95, categoria: "Audio" },
    { nombre: "Cargador Carga Rápida", precio: 25, categoria: "Accesorios" },
    { nombre: "Tapete para Mouse XL", precio: 15, categoria: "Accesorios" }
];

// 1. Filtrar productos económicos (menos de $100)
export const filtrarEconomicos = () => {
    // filter() devuelve un nuevo arreglo con los elementos que cumplen la condición
    return productos.filter(producto => producto.precio < 100);
};

// 2. Ordenar alfabéticamente por nombre
export const ordenarPorNombre = (listaProductos) => {
    // Usamos el operador de propagación [...listaProductos] para no mutar el arreglo original,
    // ya que sort() modifica el arreglo sobre el que se aplica.
    return [...listaProductos].sort((a, b) => a.nombre.localeCompare(b.nombre));
};

// 3. Obtener solo los nombres de los productos
export const obtenerNombres = (listaProductos) => {
    // map() transforma cada elemento del arreglo y devuelve uno nuevo con los resultados
    return listaProductos.map(producto => producto.nombre);
};

// 4. BONUS Opcional: Calcular el costo total de los productos económicos usando reduce()
export const calcularTotalInventario = (listaProductos) => {
    // reduce() acumula los valores basándose en una función
    return listaProductos.reduce((acumulador, producto) => acumulador + producto.precio, 0);
};
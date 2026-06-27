
import { 
    filtrarEconomicos, 
    ordenarPorNombre, 
    obtenerNombres, 
    calcularTotalInventario 
} from './tienda.js';

const ejecutarProcesamiento = () => {
    console.log("=== 🛒 PROCESAMIENTO DE TIENDA ONLINE ===");

    // Paso 1: Filtrar
    const economicos = filtrarEconomicos();
    console.log("\n1. Productos que cuestan menos de $100 (filter):");
    console.table(economicos); // console.table se ve hermoso en la terminal para arreglos de objetos

    // Paso 2: Ordenar
    const ordenados = ordenarPorNombre(economicos);
    console.log("\n2. Productos económicos ordenados alfabéticamente (sort):");
    console.table(ordenados);

    // Paso 3: Mapear nombres
    const nombres = obtenerNombres(ordenados);
    console.log("\n3. Solo los nombres de los productos procesados (map):");
    console.log(nombres);

    // Paso 4: Caso de uso extra (reduce)
    const costoTotal = calcularTotalInventario(economicos);
    console.log(`\n✨ [Bonus] Costo total de adquirir todos los productos económicos (reduce): $${costoTotal}`);
    console.log("=========================================");
};

// Iniciar la aplicación
ejecutarProcesamiento();
// ===== ejemplo-uso.js =====
import axios from 'axios'; // npm install axios
const { post, get, put, patch, delete: del } = axios;

const BASE_URL = 'http://localhost:3000/api';

async function ejemploUsoAPI() {
    try {
        console.log('🚀 Iniciando ejemplos de uso de la API...\n');

        // 1. Crear producto
        console.log('=== CREAR PRODUCTO ===');
        const nuevoProducto = await post(`${BASE_URL}/productos`, {
            nombre: 'Laptop Gaming RGB',
            precio: 1500,
            categoria: 'electrónicos',
            stock: 10,
            descripcion: 'Laptop para gaming con luces RGB'
        });
        console.log('Producto creado:', nuevoProducto.data);

        const productoId = nuevoProducto.data.data._id;

        // 2. Obtener todos los productos
        console.log('\n=== OBTENER TODOS LOS PRODUCTOS ===');
        const productos = await get(`${BASE_URL}/productos?pagina=1&limite=5`);
        console.log('Productos paginados:', productos.data);

        // 3. Obtener producto por ID
        console.log('\n=== OBTENER PRODUCTO POR ID ===');
        const producto = await get(`${BASE_URL}/productos/${productoId}`);
        console.log('Producto encontrado:', producto.data);

        // 4. Actualizar producto
        console.log('\n=== ACTUALIZAR PRODUCTO ===');
        const productoActualizado = await put(`${BASE_URL}/productos/${productoId}`, {
            precio: 1400,
            stock: 8,
            enOferta: true
        });
        console.log('Producto actualizado:', productoActualizado.data);

        // 5. Buscar con filtros
        console.log('\n=== BUSCAR CON FILTROS ===');
        const productosFiltrados = await get(
            `${BASE_URL}/productos?categoria=electrónicos&precio_min=1000`
        );
        console.log('Productos filtrados:', productosFiltrados.data);

        // 6. Productos con stock bajo
        console.log('\n=== PRODUCTOS CON STOCK BAJO ===');
        const stockBajo = await get(`${BASE_URL}/productos/stock-bajo?minimo=10`);
        console.log('Stock bajo:', stockBajo.data);

        // 7. Desactivar producto
        console.log('\n=== DESACTIVAR PRODUCTO ===');
        const desactivado = await patch(`${BASE_URL}/productos/${productoId}/desactivar`);
        console.log('Producto desactivado:', desactivado.data);

        // 8. Eliminar producto
        const eliminado = await del(`${BASE_URL}/productos/${productoId}`);
        console.log('Producto eliminado:', eliminado.data);
        console.log('Producto eliminado:', eliminado.data);

    } catch (error) {
        console.error('Error en ejemplo:', error.response?.data || error.message);
    }
}

// Ejecutar ejemplo si el servidor está corriendo
ejemploUsoAPI();
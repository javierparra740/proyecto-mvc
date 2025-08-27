// ===== models/ProductoModel.js =====
import BaseModel from './BaseModel.js';

class ProductoModel extends BaseModel {
    constructor() {
        super('productos');
    }

    // Validaciones específicas para productos
    validarProducto(data) {
        const errores = [];

        if (!data.nombre || data.nombre.trim() === '') {
            errores.push('El nombre es requerido');
        }

        if (!data.precio || data.precio <= 0) {
            errores.push('El precio debe ser mayor a 0');
        }

        if (!data.categoria || data.categoria.trim() === '') {
            errores.push('La categoría es requerida');
        }

        if (data.stock < 0) {
            errores.push('El stock no puede ser negativo');
        }

        return errores;
    }

    // Crear producto con validación
    async crearProducto(data) {
        const errores = this.validarProducto(data);
        if (errores.length > 0) {
            throw new Error(`Errores de validación: ${errores.join(', ')}`);
        }

        return await this.create({
            nombre: data.nombre.trim(),
            precio: parseFloat(data.precio),
            categoria: data.categoria.trim(),
            stock: parseInt(data.stock) || 0,
            descripcion: data.descripcion || '',
            activo: data.activo !== undefined ? data.activo : true
        });
    }

    // Buscar productos por categoría
    async buscarPorCategoria(categoria) {
        return await this.findAll({ categoria: categoria });
    }

    // Buscar productos con stock bajo
    async buscarStockBajo(minimo = 5) {
        return await this.findAll({
            stock: { $lte: minimo },
            activo: true
        });
    }

    // Buscar productos en rango de precio
    async buscarPorRangoPrecio(precioMin, precioMax) {
        return await this.findAll({
            precio: { $gte: precioMin, $lte: precioMax },
            activo: true
        });
    }

    // Actualizar stock
    async actualizarStock(id, nuevoStock) {
        if (nuevoStock < 0) {
            throw new Error('El stock no puede ser negativo');
        }
        return await this.updateById(id, { stock: nuevoStock });
    }

    // Desactivar producto (soft delete)
    async desactivarProducto(id) {
        return await this.updateById(id, { activo: false });
    }
}

export default ProductoModel;
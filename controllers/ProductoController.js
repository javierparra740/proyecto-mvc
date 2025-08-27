// ===== controllers/ProductoController.js =====
import ProductoModel from '../models/ProductoModel';

class ProductoController {
    constructor() {
        this.productoModel = new ProductoModel();
    }

    // Crear producto
    async crear(req, res) {
        try {
            const producto = await this.productoModel.crearProducto(req.body);
            res.status(201).json({
                success: true,
                message: 'Producto creado exitosamente',
                data: producto
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }

    // Obtener todos los productos
    async obtenerTodos(req, res) {
        try {
            const { categoria, precio_min, precio_max, pagina = 1, limite = 10 } = req.query;
            let filtro = { activo: true };

            // Aplicar filtros
            if (categoria) {
                filtro.categoria = categoria;
            }

            if (precio_min || precio_max) {
                filtro.precio = {};
                if (precio_min) filtro.precio.$gte = parseFloat(precio_min);
                if (precio_max) filtro.precio.$lte = parseFloat(precio_max);
            }

            const resultado = await this.productoModel.paginate(
                filtro,
                parseInt(pagina),
                parseInt(limite),
                { fechaCreacion: -1 }
            );

            res.json({
                success: true,
                data: resultado
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // Obtener producto por ID
    async obtenerPorId(req, res) {
        try {
            const producto = await this.productoModel.findById(req.params.id);
            if (!producto) {
                return res.status(404).json({
                    success: false,
                    message: 'Producto no encontrado'
                });
            }

            res.json({
                success: true,
                data: producto
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // Actualizar producto
    async actualizar(req, res) {
        try {
            const producto = await this.productoModel.updateById(req.params.id, req.body);
            if (!producto) {
                return res.status(404).json({
                    success: false,
                    message: 'Producto no encontrado'
                });
            }

            res.json({
                success: true,
                message: 'Producto actualizado exitosamente',
                data: producto
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // Eliminar producto
    async eliminar(req, res) {
        try {
            const eliminado = await this.productoModel.deleteById(req.params.id);
            if (!eliminado) {
                return res.status(404).json({
                    success: false,
                    message: 'Producto no encontrado'
                });
            }

            res.json({
                success: true,
                message: 'Producto eliminado exitosamente'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // Desactivar producto
    async desactivar(req, res) {
        try {
            const producto = await this.productoModel.desactivarProducto(req.params.id);
            if (!producto) {
                return res.status(404).json({
                    success: false,
                    message: 'Producto no encontrado'
                });
            }

            res.json({
                success: true,
                message: 'Producto desactivado exitosamente',
                data: producto
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // Obtener productos con stock bajo
    async stockBajo(req, res) {
        try {
            const minimo = parseInt(req.query.minimo) || 5;
            const productos = await this.productoModel.buscarStockBajo(minimo);

            res.json({
                success: true,
                data: productos,
                message: `Productos con stock menor o igual a ${minimo}`
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

export default ProductoController;
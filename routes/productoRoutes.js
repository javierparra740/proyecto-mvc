// ===== routes/productoRoutes.js =====
import { Router } from 'express';
import ProductoController from '../controllers/ProductoController.js';

const router = Router();
const productoController = new ProductoController();

// Rutas para productos
router.post('/', (req, res) => productoController.crear(req, res));
router.get('/', (req, res) => productoController.obtenerTodos(req, res));
router.get('/stock-bajo', (req, res) => productoController.stockBajo(req, res));
router.get('/:id', (req, res) => productoController.obtenerPorId(req, res));
router.put('/:id', (req, res) => productoController.actualizar(req, res));
router.delete('/:id', (req, res) => productoController.eliminar(req, res));
router.patch('/:id/desactivar', (req, res) => productoController.desactivar(req, res));

export default router;
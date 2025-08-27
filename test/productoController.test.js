// ===== test/productoController.test.js =====
import ProductoController from '../controllers/ProductoController';
import { prototype } from '../models/ProductoModel';

// Mock del modelo
jest.mock('../models/ProductoModel');

describe('ProductoController', () => {
    let productoController;
    let mockRequest;
    let mockResponse;

    beforeEach(() => {
        productoController = new ProductoController();
        mockRequest = {};
        mockResponse = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };
    });

    describe('crear', () => {
        it('debería crear un producto exitosamente', async () => {
            const nuevoProducto = {
                _id: '507f1f77bcf86cd799439011',
                nombre: 'Laptop Test',
                precio: 1000,
                categoria: 'electrónicos'
            };

            prototype.crearProducto = jest.fn().mockResolvedValue(nuevoProducto);

            mockRequest.body = {
                nombre: 'Laptop Test',
                precio: 1000,
                categoria: 'electrónicos'
            };

            await productoController.crear(mockRequest, mockResponse);

            expect(mockResponse.status).toHaveBeenCalledWith(201);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                message: 'Producto creado exitosamente',
                data: nuevoProducto
            });
        });

        it('debería manejar errores de validación', async () => {
            prototype.crearProducto = jest.fn()
                .mockRejectedValue(new Error('El nombre es requerido'));

            mockRequest.body = {};

            await productoController.crear(mockRequest, mockResponse);

            expect(mockResponse.status).toHaveBeenCalledWith(400);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: false,
                message: 'El nombre es requerido'
            });
        });
    });
});
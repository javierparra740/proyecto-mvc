// ===== middleware/errorHandler.js =====
import { error as _error } from '../utils/logger.js';
import { error as __error } from '../views/ResponseView.js';

class ErrorHandler {
    static handle(err, req, res, next) {
        _error('Error capturado:', err);

        // Error de validación de MongoDB
        if (err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map(e => e.message);
            return res.status(400).json(
                __error('Errores de validación', 400, errors)
            );
        }

        // Error de cast de MongoDB (ObjectId inválido)
        if (err.name === 'CastError') {
            return res.status(400).json(
                __error('ID inválido', 400)
            );
        }

        // Error de duplicado de MongoDB
        if (err.code === 11000) {
            const campo = Object.keys(err.keyPattern)[0];
            return res.status(400).json(
                __error(`Ya existe un registro con ese ${campo}`, 400)
            );
        }

        // Error de JWT
        if (err.name === 'JsonWebTokenError') {
            return res.status(401).json(
                __error('Token inválido', 401)
            );
        }

        if (err.name === 'TokenExpiredError') {
            return res.status(401).json(
                __error('Token expirado', 401)
            );
        }

        // Error por defecto
        const statusCode = err.statusCode || 500;
        const message = err.message || 'Error interno del servidor';

        res.status(statusCode).json(
            __error(message, statusCode)
        );
    }

    static notFound(req, res) {
        res.status(404).json(
            __error(`Ruta ${req.originalUrl} no encontrada`, 404)
        );
    }

    static async handleUncaughtException(error) {
        _error('Excepción no capturada:', error);
        process.exit(1);
    }

    static async handleUnhandledRejection(reason) {
        _error('Promise rechazada no manejada:', reason);
        process.exit(1);
    }
}

export default ErrorHandler;
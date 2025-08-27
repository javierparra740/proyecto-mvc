// ===== app.js - Aplicación principal =====

import express, { json, urlencoded } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
require('dotenv').config();

import { server as _server } from './config/config.js';
import { conectar, desconectar } from './config/database.js';
import { notFound, handle, handleUncaughtException, handleUnhandledRejection } from './middlewares/errorHandler.js';
import { generalLimiter } from './middlewares/rateLimitMiddleware.js';
import { info, error as _error } from './utils/logger.js';

// Importar rutas
import productoRoutes from './routes/productoRoutes.js';
import authRoutes from './routes/authRoutes.js';

const app = express();

// Middlewares de seguridad
app.use(helmet());
app.use(compression());
app.use(cors(_server.cors));

// Rate limiting
app.use(generalLimiter);

// Parsing
app.use(json({ limit: '3mb' }));
app.use(urlencoded({ extended: true, limit: '3mb' }));

// Logging de requests
app.use((req, res, next) => {
    info(`${req.method} ${req.path} - ${req.ip}`);
    next();
});

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/productos', productoRoutes);

// Ruta de health check
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development'
    });
});

// Manejo de errores
app.use('*', notFound);
app.use(handle);

// Manejo de excepciones no capturadas
process.on('uncaughtException', handleUncaughtException);
process.on('unhandledRejection', handleUnhandledRejection);

// Iniciar servidor
async function iniciarServidor() {
    try {
        await conectar();

        const server = app.listen(_server.port, () => {
            info(`🚀 Servidor ejecutándose en puerto ${_server.port}`);
            info(`🌍 Entorno: ${process.env.NODE_ENV || 'development'}`);
            info(`📖 Health check: http://localhost:${_server.port}/health`);
        });

        // Graceful shutdown
        const gracefulShutdown = async (signal) => {
            info(`\n🛑 Recibida señal ${signal}. Cerrando servidor...`);

            server.close(async () => {
                info('📴 Servidor HTTP cerrado');

                try {
                    await desconectar();
                    info('✅ Desconexión de base de datos exitosa');
                    process.exit(0);
                } catch (error) {
                    _error('❌ Error al desconectar base de datos:', error);
                    process.exit(1);
                }
            });
        };

        process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
        process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    } catch (error) {
        _error('❌ Error al iniciar servidor:', error);
        process.exit(1);
    }
}

// Solo iniciar si este es el archivo principal
if (require.main === module) {
    iniciarServidor();
}

export default app;
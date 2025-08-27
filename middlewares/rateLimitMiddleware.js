// ===== middleware/rateLimitMiddleware.js =====
import rateLimit from 'express-rate-limit';
import { error } from '../views/ResponseView.js';

// Rate limiting para API general
const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 100, // máximo 100 requests por IP
    message: error('Demasiadas peticiones, intenta de nuevo más tarde', 429),
    standardHeaders: true,
    legacyHeaders: false
});

// Rate limiting para autenticación
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5, // máximo 5 intentos de login por IP
    message: error('Demasiados intentos de login, intenta de nuevo más tarde', 429),
    skipSuccessfulRequests: true
});

export default {
    generalLimiter,
    authLimiter
};
// ===== routes/authRoutes.js =====
import { Router } from 'express';
import AuthController from '../controllers/AuthController.js';
import { validarCamposRequeridos, validarTipos } from '../middlewares/validationMiddleware.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { authLimiter } from '../middlewares/rateLimitMiddleware.js';

const router = Router();
const authController = new AuthController();

// Rutas públicas con rate limiting
router.post('/register',
    authLimiter,
    validarCamposRequeridos(['nombre', 'email', 'password']),
    validarTipos({ nombre: 'string', email: 'string', password: 'string' }),
    (req, res, next) => authController.register(req, res, next)
);

router.post('/login',
    authLimiter,
    validarCamposRequeridos(['email', 'password']),
    (req, res, next) => authController.login(req, res, next)
);

// Rutas protegidas
router.get('/perfil',
    authenticateToken,
    (req, res, next) => authController.perfil(req, res, next)
);

router.put('/cambiar-password',
    authenticateToken,
    validarCamposRequeridos(['passwordActual', 'passwordNuevo']),
    (req, res, next) => authController.cambiarPassword(req, res, next)
);

export default router;
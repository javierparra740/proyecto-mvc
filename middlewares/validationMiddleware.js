// ===== middleware/validationMiddleware.js =====
import { error } from '../views/ResponseView.js';

// Middleware para validar campos requeridos
const validarCamposRequeridos = (camposRequeridos) => {
    return (req, res, next) => {
        const errores = [];

        camposRequeridos.forEach(campo => {
            if (!req.body[campo]) {
                errores.push(`El campo '${campo}' es requerido`);
            }
        });

        if (errores.length > 0) {
            return res.status(400).json(error(
                'Errores de validación',
                400,
                errores
            ));
        }

        next();
    };
};

// Middleware para validar tipos de datos
const validarTipos = (validaciones) => {
    return (req, res, next) => {
        const errores = [];

        Object.keys(validaciones).forEach(campo => {
            const valor = req.body[campo];
            const tipo = validaciones[campo];

            if (valor !== undefined) {
                switch (tipo) {
                    case 'number':
                        if (isNaN(valor)) {
                            errores.push(`${campo} debe ser un número`);
                        }
                        break;
                    case 'string':
                        if (typeof valor !== 'string') {
                            errores.push(`${campo} debe ser texto`);
                        }
                        break;
                    case 'boolean':
                        if (typeof valor !== 'boolean') {
                            errores.push(`${campo} debe ser verdadero o falso`);
                        }
                        break;
                }
            }
        });

        if (errores.length > 0) {
            return res.status(400).json(error(
                'Errores de validación de tipos',
                400,
                errores
            ));
        }

        next();
    };
};

export default {
    validarCamposRequeridos,
    validarTipos
};
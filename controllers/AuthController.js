// ===== controllers/AuthController.js =====
import { sign } from 'jsonwebtoken';
import UsuarioModel from '../models/UsuarioModel';
import { badRequest, created, unauthorized, success, notFound } from '../utils/ApiResponse';
import { info } from '../utils/logger';
import { jwt as _jwt } from '../config/config';

class AuthController {
    constructor() {
        this.usuarioModel = new UsuarioModel();
    }

    async register(req, res, next) {
        try {
            const { nombre, email, password, rol } = req.body;

            // Verificar si el usuario ya existe
            const usuarioExistente = await this.usuarioModel.findOne({ email: email.toLowerCase() });
            if (usuarioExistente) {
                return res.status(400).json(
                    badRequest('El email ya está registrado')
                );
            }

            // Crear usuario
            const nuevoUsuario = await this.usuarioModel.crearUsuario({
                nombre, email, password, rol
            });

            // Generar token
            const token = sign(
                { id: nuevoUsuario._id, email: nuevoUsuario.email, rol: nuevoUsuario.rol },
                _jwt.secret,
                { expiresIn: _jwt.expiresIn }
            );

            info(`Usuario registrado: ${email}`);

            res.status(201).json(
                created({
                    usuario: {
                        id: nuevoUsuario._id,
                        nombre: nuevoUsuario.nombre,
                        email: nuevoUsuario.email,
                        rol: nuevoUsuario.rol
                    },
                    token
                }, 'Usuario registrado exitosamente')
            );

        } catch (error) {
            next(error);
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body;

            // Validar credenciales
            const usuario = await this.usuarioModel.validarCredenciales(email, password);
            if (!usuario) {
                return res.status(401).json(
                    unauthorized('Credenciales inválidas')
                );
            }

            // Generar token
            const token = sign(
                { id: usuario._id, email: usuario.email, rol: usuario.rol },
                _jwt.secret,
                { expiresIn: _jwt.expiresIn }
            );

            info(`Usuario logueado: ${email}`);

            res.json(
                success({
                    usuario: {
                        id: usuario._id,
                        nombre: usuario.nombre,
                        email: usuario.email,
                        rol: usuario.rol
                    },
                    token
                }, 'Login exitoso')
            );

        } catch (error) {
            next(error);
        }
    }

    async cambiarPassword(req, res, next) {
        try {
            const { passwordActual, passwordNuevo } = req.body;
            const userId = req.user.id;

            await this.usuarioModel.cambiarPassword(userId, passwordActual, passwordNuevo);

            info(`Password cambiado para usuario: ${req.user.email}`);

            res.json(
                success(null, 'Contraseña cambiada exitosamente')
            );

        } catch (error) {
            next(error);
        }
    }

    async perfil(req, res, next) {
        try {
            const usuario = await this.usuarioModel.findById(req.user.id);
            if (!usuario) {
                return res.status(404).json(
                    notFound('Usuario no encontrado')
                );
            }

            const { password, ...usuarioSinPassword } = usuario;

            res.json(
                success(usuarioSinPassword, 'Perfil obtenido exitosamente')
            );

        } catch (error) {
            next(error);
        }
    }
}

export default AuthController;